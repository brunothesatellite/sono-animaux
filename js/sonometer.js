/*
 * Sonomètre Bitan / SKU001 en USB (WebHID, avec repli WebUSB).
 *
 * Protocole repris de bitan-sono (slm/protocol.py et mobile/protocol.js) :
 * VID 0x64BD / PID 0x74E3, trames HID de 9 octets dont seuls les 8 octets
 * utiles circulent (l'ID de rapport 0 n'est pas transmis sur le bus).
 *
 *   demande de mesure : [0xB3, 0, 0, 0, 0, 0, 0, 0]
 *   réponse           : [valeur_hi, valeur_lo, drapeaux, ...]
 *   valeur (dB)       : entier signé 16 bits / 10
 */
(function (global) {
  'use strict';

  var VID = 0x64bd;
  var PID = 0x74e3;
  var REPORT_ID = 0x00;
  var CMD_READ_POINT = 0xb3;
  var PAYLOAD_LEN = 8;

  function fail(code, message, cause) {
    var err = new Error(message);
    err.code = code;
    if (cause) err.cause = cause;
    return err;
  }

  function isRefusal(err) {
    var text = String((err && err.name) || '') + ' ' + String((err && err.message) || err || '');
    return /Security|NotAllowed|Access denied|permission/i.test(text);
  }

  function isCancelled(err) {
    var text = String((err && err.name) || '') + ' ' + String((err && err.message) || '');
    return /NotFound|No device selected|chooser/i.test(text);
  }

  function sleep(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function readPoint() {
    var out = new Uint8Array(PAYLOAD_LEN);
    out[0] = CMD_READ_POINT;
    return out;
  }

  function normalize(raw) {
    var bytes = raw instanceof Uint8Array ? raw : new Uint8Array(raw || []);
    if (bytes.length >= 9) return bytes.subarray(0, 9);
    if (bytes.length === 8) {
      var out = new Uint8Array(9);
      out[0] = REPORT_ID;
      out.set(bytes, 1);
      return out;
    }
    throw new Error('rapport HID trop court : ' + bytes.length + ' octets');
  }

  function parseReadPoint(raw) {
    var buf = normalize(raw);
    var raw16 = (buf[1] << 8) | buf[2];
    var signed = raw16 >= 0x8000 ? raw16 - 0x10000 : raw16;
    var flags = buf[3];
    return {
      value: signed / 10,
      batteryLow: Boolean(flags & 0x80),
      mode: flags & 0x40 ? 'FAST' : 'SLOW',
      maxHold: Boolean(flags & 0x20),
      weighting: flags & 0x10 ? 'C' : 'A',
      range: flags & 0x0f
    };
  }

  /* ---------------------------------------------------------------------- */
  /* Transport WebHID                                                       */
  /* ---------------------------------------------------------------------- */
  function HidTransport() {
    this.kind = 'hid';
    this.label = 'WebHID';
    this.device = null;
    this.onReport = null;
    this.onError = null;
    this.onDisconnect = null;
  }

  HidTransport.available = function () {
    return typeof navigator !== 'undefined' && Boolean(navigator.hid);
  };

  HidTransport.prototype.open = async function () {
    var hid = navigator.hid;
    var device = null;
    var known = await hid.getDevices();
    for (var i = 0; i < known.length; i++) {
      if (known[i].vendorId === VID && known[i].productId === PID) {
        device = known[i];
        break;
      }
    }
    if (!device) {
      var picked;
      try {
        picked = await hid.requestDevice({ filters: [{ vendorId: VID, productId: PID }] });
      } catch (err) {
        if (isCancelled(err)) throw fail('cancelled', 'Aucun sonomètre sélectionné', err);
        if (isRefusal(err)) throw fail('no-permission', 'Accès au sonomètre refusé', err);
        throw fail('no-device', String((err && err.message) || err), err);
      }
      device = picked && picked[0];
    }
    if (!device) throw fail('no-device', 'Aucun sonomètre trouvé');
    if (!device.opened) {
      try {
        await device.open();
      } catch (err) {
        if (isRefusal(err)) throw fail('no-permission', 'Accès au sonomètre refusé', err);
        throw fail('open', String((err && err.message) || err), err);
      }
    }
    this.device = device;
    var self = this;
    this._onInput = function (event) {
      var view = event.data;
      if (!view) return;
      var bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength).slice();
      if (self.onReport) self.onReport(bytes);
    };
    this._onDisconnect = function (event) {
      if (event.device !== self.device) return;
      if (self.onDisconnect) self.onDisconnect();
    };
    device.addEventListener('inputreport', this._onInput);
    hid.addEventListener('disconnect', this._onDisconnect);
    this.label = device.productName || 'Sonomètre USB';
  };

  HidTransport.prototype.write = async function (bytes) {
    if (!this.device) throw fail('closed', 'Sonomètre fermé');
    await this.device.sendReport(REPORT_ID, bytes);
  };

  HidTransport.prototype.close = async function () {
    var device = this.device;
    this.device = null;
    if (this._onDisconnect && typeof navigator !== 'undefined' && navigator.hid) {
      try { navigator.hid.removeEventListener('disconnect', this._onDisconnect); } catch (e) {}
    }
    if (device) {
      if (this._onInput) {
        try { device.removeEventListener('inputreport', this._onInput); } catch (e) {}
      }
      try { await device.close(); } catch (e) {}
    }
  };

  /* ---------------------------------------------------------------------- */
  /* Transport WebUSB (repli)                                               */
  /* ---------------------------------------------------------------------- */
  function UsbTransport() {
    this.kind = 'usb';
    this.label = 'WebUSB';
    this.device = null;
    this.iface = null;
    this.epIn = null;
    this.epOut = null;
    this.running = false;
    this.onReport = null;
    this.onError = null;
    this.onDisconnect = null;
  }

  UsbTransport.available = function () {
    return typeof navigator !== 'undefined' && Boolean(navigator.usb);
  };

  function interfaceCandidates(configuration) {
    var found = [];
    var interfaces = (configuration && configuration.interfaces) || [];
    for (var i = 0; i < interfaces.length; i++) {
      var iface = interfaces[i];
      var alts = iface.alternates || [];
      for (var j = 0; j < alts.length; j++) {
        var alt = alts[j];
        var endpoints = alt.endpoints || [];
        var epIn = null;
        var epOut = null;
        for (var k = 0; k < endpoints.length; k++) {
          var ep = endpoints[k];
          if (ep.type !== 'interrupt') continue;
          if (ep.direction === 'in' && !epIn) epIn = ep;
          if (ep.direction === 'out' && !epOut) epOut = ep;
        }
        if (!epIn && !epOut) continue;
        found.push({
          iface: iface,
          alt: alt,
          epIn: epIn,
          epOut: epOut,
          isHid: alt.interfaceClass === 0x03
        });
      }
    }
    function rank(c) {
      if (c.isHid && c.epIn && c.epOut) return 0;
      if (c.epIn && c.epOut) return 1;
      if (c.isHid && c.epIn) return 2;
      if (c.epIn) return 3;
      return 4;
    }
    return found
      .map(function (c, index) { return { c: c, index: index }; })
      .sort(function (a, b) { return rank(a.c) - rank(b.c) || a.index - b.index; })
      .map(function (x) { return x.c; });
  }

  UsbTransport.prototype.open = async function () {
    var usb = navigator.usb;
    var device = null;
    var known = await usb.getDevices();
    for (var i = 0; i < known.length; i++) {
      if (known[i].vendorId === VID && known[i].productId === PID) {
        device = known[i];
        break;
      }
    }
    if (!device) {
      try {
        device = await usb.requestDevice({ filters: [{ vendorId: VID, productId: PID }] });
      } catch (err) {
        if (isCancelled(err)) throw fail('cancelled', 'Aucun sonomètre sélectionné', err);
        if (isRefusal(err)) throw fail('no-permission', 'Accès au sonomètre refusé', err);
        throw fail('no-device', String((err && err.message) || err), err);
      }
    }
    if (!device) throw fail('no-device', 'Aucun sonomètre trouvé');
    try {
      await device.open();
      if (device.configuration === null) await device.selectConfiguration(1);
    } catch (err) {
      try { await device.close(); } catch (e) {}
      if (isRefusal(err)) throw fail('no-permission', 'Accès au sonomètre refusé', err);
      throw fail('open', String((err && err.message) || err), err);
    }

    var candidates = interfaceCandidates(device.configuration).filter(function (c) { return c.epIn; });
    if (!candidates.length) {
      try { await device.close(); } catch (e) {}
      throw fail('no-endpoint', 'Le sonomètre ne présente aucune interface lisible');
    }

    var lastError = null;
    for (var c = 0; c < candidates.length; c++) {
      var cand = candidates[c];
      var claimed = false;
      try {
        await device.claimInterface(cand.iface.interfaceNumber);
        claimed = true;
        var current = null;
        var ifaces = (device.configuration && device.configuration.interfaces) || [];
        for (var n = 0; n < ifaces.length; n++) {
          if (ifaces[n].interfaceNumber === cand.iface.interfaceNumber) {
            current = ifaces[n].alternate && ifaces[n].alternate.alternateSetting;
          }
        }
        if (cand.alt.alternateSetting !== current) {
          await device.selectAlternateInterface(cand.iface.interfaceNumber, cand.alt.alternateSetting);
        }
      } catch (err) {
        lastError = err;
        if (claimed) {
          try { await device.releaseInterface(cand.iface.interfaceNumber); } catch (e) {}
        }
        continue;
      }

      this.device = device;
      this.iface = cand.iface;
      this.epIn = cand.epIn;
      this.epOut = cand.epOut;
      this.inLength = Math.max(PAYLOAD_LEN, cand.epIn.packetSize || PAYLOAD_LEN);
      this.running = true;
      var self = this;
      this._onDisconnect = function (event) {
        if (event.device === self.device && self.onDisconnect) self.onDisconnect();
      };
      usb.addEventListener('disconnect', this._onDisconnect);
      this._readLoop().catch(function (err) {
        if (self.running && self.onError) self.onError(err);
      });
      this.label = device.productName || 'Sonomètre USB';
      return;
    }

    try { await device.close(); } catch (e) {}
    throw fail(
      /claim/i.test(String((lastError && lastError.message) || '')) ? 'claim' : 'open',
      'Impossible de prendre l’interface du sonomètre (déjà utilisée par le système)',
      lastError
    );
  };

  UsbTransport.prototype._readLoop = async function () {
    while (this.running && this.device) {
      var result;
      try {
        result = await this.device.transferIn(this.epIn.endpointNumber, this.inLength);
      } catch (err) {
        if (this.running && this.onError) this.onError(err);
        return;
      }
      if (!this.running) return;
      if (result && result.data && result.data.byteLength) {
        var buffer = result.data.buffer;
        var bytes = new Uint8Array(buffer, result.data.byteOffset, result.data.byteLength).slice();
        if (this.onReport) this.onReport(bytes);
      } else if (result && result.status && result.status !== 'ok') {
        if (this.onError) this.onError(new Error('transfert USB ' + result.status));
        return;
      }
    }
  };

  UsbTransport.prototype.write = async function (bytes) {
    if (!this.device || !this.epOut) throw fail('closed', 'Sonomètre fermé');
    await this.device.transferOut(this.epOut.endpointNumber, bytes);
  };

  UsbTransport.prototype.close = async function () {
    this.running = false;
    var device = this.device;
    this.device = null;
    if (this._onDisconnect && typeof navigator !== 'undefined' && navigator.usb) {
      try { navigator.usb.removeEventListener('disconnect', this._onDisconnect); } catch (e) {}
    }
    if (device) {
      if (this.iface) {
        try { await device.releaseInterface(this.iface.interfaceNumber); } catch (e) {}
      }
      try { await device.close(); } catch (e) {}
    }
  };

  /* ---------------------------------------------------------------------- */
  /* Session : interrogation périodique du sonomètre                        */
  /* ---------------------------------------------------------------------- */
  function SonometerSession(options) {
    options = options || {};
    this.interval = Math.max(150, Number(options.interval) || 250);
    this.onMeasurement = options.onMeasurement || function () {};
    this.onStatus = options.onStatus || function () {};
    this.transport = null;
    this.connected = false;
    this.running = false;
    this._token = 0;
    this._queue = [];
    this._waiter = null;
    this._busy = false;
  }

  SonometerSession.supported = function () {
    return HidTransport.available() || UsbTransport.available();
  };

  SonometerSession.prototype.connect = async function () {
    if (this.connected) return true;
    if (this._busy) return false;
    this._busy = true;
    try {
      if (!SonometerSession.supported()) {
        throw fail('unsupported', 'Ce navigateur ne gère pas l’USB (Chrome ou Edge requis)');
      }
      // WebHID est la voie propre sur ordinateur ; WebUSB sert de repli.
      var transport = HidTransport.available() ? new HidTransport() : new UsbTransport();
      this.transport = transport;
      var self = this;
      transport.onReport = function (bytes) { self._handleReport(bytes); };
      transport.onError = function (err) { self._lost(err); };
      transport.onDisconnect = function () { self._lost(null); };
      await transport.open();
      this.connected = true;
      this.running = true;
      this._token += 1;
      this._pollLoop(this._token);
      this.onStatus('connected', transport.label || 'Sonomètre USB');
      return true;
    } catch (err) {
      if (this.transport) {
        try { await this.transport.close(); } catch (e) {}
      }
      this.transport = null;
      this.connected = false;
      this.running = false;
      throw err;
    } finally {
      this._busy = false;
    }
  };

  SonometerSession.prototype.disconnect = async function () {
    this.running = false;
    this._token += 1;
    var wasConnected = this.connected;
    this.connected = false;
    this._cancelWaiter();
    this._queue.length = 0;
    var transport = this.transport;
    this.transport = null;
    if (transport) {
      try { await transport.close(); } catch (e) {}
    }
    if (wasConnected) this.onStatus('disconnected', '');
  };

  SonometerSession.prototype._handleReport = function (bytes) {
    if (this._waiter) {
      var waiter = this._waiter;
      this._waiter = null;
      clearTimeout(waiter.timer);
      waiter.resolve(bytes);
    } else {
      this._queue.push(bytes);
      if (this._queue.length > 4) this._queue.shift();
    }
  };

  SonometerSession.prototype._cancelWaiter = function () {
    if (!this._waiter) return;
    clearTimeout(this._waiter.timer);
    this._waiter.resolve(null);
    this._waiter = null;
  };

  SonometerSession.prototype._nextReport = function (timeoutMs) {
    if (this._queue.length) return Promise.resolve(this._queue.shift());
    var self = this;
    return new Promise(function (resolve) {
      var waiter = {
        resolve: resolve,
        timer: setTimeout(function () {
          if (self._waiter === waiter) self._waiter = null;
          resolve(null);
        }, timeoutMs)
      };
      self._waiter = waiter;
    });
  };

  SonometerSession.prototype._request = async function (bytes, timeoutMs) {
    if (!this.transport || !this.connected) return null;
    this._queue.length = 0;
    this._cancelWaiter();
    await this.transport.write(bytes);
    return this._nextReport(timeoutMs);
  };

  SonometerSession.prototype._lost = function (err) {
    if (!this.running) return;
    this.running = false;
    this._token += 1;
    var hadConnection = this.connected;
    this.connected = false;
    this._cancelWaiter();
    this._queue.length = 0;
    var transport = this.transport;
    this.transport = null;
    if (transport) {
      try { transport.close(); } catch (e) {}
    }
    if (hadConnection) {
      this.onStatus('disconnected', String((err && err.message) || ''));
    }
  };

  SonometerSession.prototype._pollLoop = async function (token) {
    var missed = 0;
    while (this.running && token === this._token) {
      var started = Date.now();
      try {
        var raw = await this._request(readPoint(), Math.min(600, this.interval + 250));
        if (!this.running || token !== this._token) return;
        if (raw) {
          missed = 0;
          try {
            var record = parseReadPoint(raw);
            if (isFinite(record.value)) this.onMeasurement(record);
          } catch (e) {
            /* trame illisible : on ignore */
          }
        } else {
          missed += 1;
          if (missed >= 8) {
            this._lost(new Error('Le sonomètre ne répond plus'));
            return;
          }
        }
      } catch (err) {
        this._lost(err);
        return;
      }
      var elapsed = Date.now() - started;
      await sleep(Math.max(0, this.interval - elapsed));
    }
  };

  global.Sonometer = {
    VID: VID,
    PID: PID,
    supported: function () { return SonometerSession.supported(); },
    hasHid: function () { return HidTransport.available(); },
    hasUsb: function () { return UsbTransport.available(); },
    create: function (options) { return new SonometerSession(options); },
    parseReadPoint: parseReadPoint,
    readPoint: readPoint
  };
})(window);
