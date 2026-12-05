// Minimal SMPP v3.4 PDU decoder (and encoder for the built-in examples).
// Runs entirely in the browser; nothing is sent anywhere.

export const COMMANDS = {
  0x80000000: "generic_nack",
  0x00000001: "bind_receiver", 0x80000001: "bind_receiver_resp",
  0x00000002: "bind_transmitter", 0x80000002: "bind_transmitter_resp",
  0x00000003: "query_sm", 0x80000003: "query_sm_resp",
  0x00000004: "submit_sm", 0x80000004: "submit_sm_resp",
  0x00000005: "deliver_sm", 0x80000005: "deliver_sm_resp",
  0x00000006: "unbind", 0x80000006: "unbind_resp",
  0x00000007: "replace_sm", 0x80000007: "replace_sm_resp",
  0x00000008: "cancel_sm", 0x80000008: "cancel_sm_resp",
  0x00000009: "bind_transceiver", 0x80000009: "bind_transceiver_resp",
  0x0000000b: "outbind",
  0x00000015: "enquire_link", 0x80000015: "enquire_link_resp",
  0x00000021: "submit_multi", 0x80000021: "submit_multi_resp",
  0x00000102: "alert_notification",
  0x00000103: "data_sm", 0x80000103: "data_sm_resp",
};

export const STATUSES = {
  0x00: "ESME_ROK", 0x01: "ESME_RINVMSGLEN", 0x02: "ESME_RINVCMDLEN", 0x03: "ESME_RINVCMDID",
  0x04: "ESME_RINVBNDSTS", 0x05: "ESME_RALYBND", 0x06: "ESME_RINVPRTFLG", 0x07: "ESME_RINVREGDLVFLG",
  0x08: "ESME_RSYSERR", 0x0a: "ESME_RINVSRCADR", 0x0b: "ESME_RINVDSTADR", 0x0c: "ESME_RINVMSGID",
  0x0d: "ESME_RBINDFAIL", 0x0e: "ESME_RINVPASWD", 0x0f: "ESME_RINVSYSID", 0x11: "ESME_RCANCELFAIL",
  0x13: "ESME_RREPLACEFAIL", 0x14: "ESME_RMSGQFUL", 0x15: "ESME_RINVSERTYP", 0x33: "ESME_RINVNUMDESTS",
  0x34: "ESME_RINVDLNAME", 0x40: "ESME_RINVDESTFLAG", 0x42: "ESME_RINVSUBREP", 0x43: "ESME_RINVESMCLASS",
  0x44: "ESME_RCNTSUBDL", 0x45: "ESME_RSUBMITFAIL", 0x48: "ESME_RINVSRCTON", 0x49: "ESME_RINVSRCNPI",
  0x50: "ESME_RINVDSTTON", 0x51: "ESME_RINVDSTNPI", 0x53: "ESME_RINVSYSTYP", 0x54: "ESME_RINVREPFLAG",
  0x55: "ESME_RINVNUMMSGS", 0x58: "ESME_RTHROTTLED", 0x61: "ESME_RINVSCHED", 0x62: "ESME_RINVEXPIRY",
  0x63: "ESME_RINVDFTMSGID", 0x64: "ESME_RX_T_APPN", 0x65: "ESME_RX_P_APPN", 0x66: "ESME_RX_R_APPN",
  0x67: "ESME_RQUERYFAIL", 0xc0: "ESME_RINVOPTPARSTREAM", 0xc1: "ESME_ROPTPARNOTALLWD",
  0xc2: "ESME_RINVPARLEN", 0xc3: "ESME_RMISSINGOPTPARAM", 0xc4: "ESME_RINVOPTPARAMVAL",
  0xfe: "ESME_RDELIVERYFAILURE", 0xff: "ESME_RUNKNOWNERR",
};

export const TLV_TAGS = {
  0x0005: "dest_addr_subunit", 0x0006: "dest_network_type", 0x0007: "dest_bearer_type",
  0x0008: "dest_telematics_id", 0x000d: "source_addr_subunit", 0x000e: "source_network_type",
  0x000f: "source_bearer_type", 0x0010: "source_telematics_id", 0x0017: "qos_time_to_live",
  0x0019: "payload_type", 0x001d: "additional_status_info_text", 0x001e: "receipted_message_id",
  0x0030: "ms_msg_wait_facilities", 0x0201: "privacy_indicator", 0x0202: "source_subaddress",
  0x0203: "dest_subaddress", 0x0204: "user_message_reference", 0x0205: "user_response_code",
  0x020a: "source_port", 0x020b: "destination_port", 0x020c: "sar_msg_ref_num",
  0x020d: "language_indicator", 0x020e: "sar_total_segments", 0x020f: "sar_segment_seqnum",
  0x0210: "sc_interface_version", 0x0302: "callback_num_pres_ind", 0x0303: "callback_num_atag",
  0x0304: "number_of_messages", 0x0381: "callback_num", 0x0420: "dpf_result",
  0x0421: "set_dpf", 0x0422: "ms_availability_status", 0x0423: "network_error_code",
  0x0424: "message_payload", 0x0425: "delivery_failure_reason", 0x0426: "more_messages_to_send",
  0x0427: "message_state", 0x0501: "ussd_service_op", 0x1201: "display_time",
  0x1203: "sms_signal", 0x1204: "ms_validity", 0x130c: "alert_on_message_delivery", 0x1380: "its_reply_type",
  0x1383: "its_session_info",
};

const MESSAGE_STATES = { 1: "ENROUTE", 2: "DELIVERED", 3: "EXPIRED", 4: "DELETED", 5: "UNDELIVERABLE", 6: "ACCEPTED", 7: "UNKNOWN", 8: "REJECTED" };
const DATA_CODING = { 0: "SMSC default alphabet", 1: "IA5 (ASCII)", 2: "8-bit binary", 3: "Latin-1", 4: "8-bit binary", 8: "UCS-2", 0xf0: "GSM flash" };
const TON = { 0: "Unknown", 1: "International", 2: "National", 3: "Network specific", 4: "Subscriber number", 5: "Alphanumeric", 6: "Abbreviated" };
const NPI = { 0: "Unknown", 1: "ISDN (E.164)", 3: "Data (X.121)", 4: "Telex", 6: "Land mobile", 8: "National", 9: "Private", 10: "ERMES", 14: "Internet (IP)", 18: "WAP client id" };

const hex = (n, w = 8) => "0x" + n.toString(16).toUpperCase().padStart(w, "0");
const bytesHex = (b) => Array.from(b, (x) => x.toString(16).toUpperCase().padStart(2, "0")).join(" ");

export function parseHex(input) {
  const clean = input.replace(/0x/gi, "").replace(/[^0-9a-f]/gi, "");
  if (clean.length % 2) throw new Error("Odd number of hex digits: check that every byte has two characters.");
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.substr(i * 2, 2), 16);
  return out;
}

class Reader {
  constructor(b, start, end) { this.b = b; this.i = start; this.end = end; }
  left() { return this.end - this.i; }
  u8(name) { if (this.left() < 1) throw new Error(`PDU ends before ${name}`); return this.b[this.i++]; }
  u16() { if (this.left() < 2) throw new Error("PDU ends inside a 2-byte field"); const v = (this.b[this.i] << 8) | this.b[this.i + 1]; this.i += 2; return v; }
  cstr(name) {
    const s = this.i;
    while (this.i < this.end && this.b[this.i] !== 0) this.i++;
    if (this.i >= this.end) throw new Error(`${name}: no NULL terminator before the end of the PDU`);
    const v = new TextDecoder("latin1").decode(this.b.slice(s, this.i));
    this.i++;
    return v;
  }
  bytes(n, name) { if (this.left() < n) throw new Error(`${name}: needs ${n} bytes, only ${this.left()} left`); const v = this.b.slice(this.i, this.i + n); this.i += n; return v; }
}

function decodeText(bytes, dataCoding) {
  if (dataCoding === 8) {
    let s = "";
    for (let i = 0; i + 1 < bytes.length; i += 2) s += String.fromCharCode((bytes[i] << 8) | bytes[i + 1]);
    return s;
  }
  if (dataCoding === 4 || dataCoding === 2) return "(binary) " + bytesHex(bytes);
  return new TextDecoder("latin1").decode(bytes);
}

function tlvValue(tag, v) {
  if (tag === 0x001e || tag === 0x001d) return new TextDecoder("latin1").decode(v).replace(/\0$/, "");
  if (tag === 0x0427 && v.length === 1) return `${v[0]} (${MESSAGE_STATES[v[0]] || "?"})`;
  if (tag === 0x0423 && v.length === 3) return `network type ${v[0]}, error ${(v[1] << 8) | v[2]} (${bytesHex(v)})`;
  if (tag === 0x0210 && v.length === 1) return `${hex(v[0], 2)} (v${v[0] >> 4}.${v[0] & 15})`;
  if (v.length === 1) return `${v[0]}`;
  if (v.length === 2) return `${(v[0] << 8) | v[1]}`;
  if (v.length === 4) return `${((v[0] << 24) >>> 0) + (v[1] << 16) + (v[2] << 8) + v[3]}`;
  return bytesHex(v);
}

function readTlvs(r, fields) {
  while (r.left() > 0) {
    if (r.left() < 4) { fields.push({ name: "trailing bytes", value: bytesHex(r.bytes(r.left(), "trailing")), warn: true }); break; }
    const tag = r.u16(); const len = r.u16();
    const v = r.bytes(len, `TLV ${hex(tag, 4)}`);
    const name = TLV_TAGS[tag] || (tag >= 0x1400 && tag <= 0x3fff ? "vendor-specific TLV" : "unknown TLV");
    fields.push({ name: `TLV ${name}`, value: `tag ${hex(tag, 4)}, length ${len}: ${tlvValue(tag, v)}`, tlv: true });
  }
}

const addr = (r, f, label) => {
  const ton = r.u8(`${label}_ton`), npi = r.u8(`${label}_npi`);
  f.push({ name: `${label}_ton`, value: `${ton} (${TON[ton] || "reserved"})` });
  f.push({ name: `${label}_npi`, value: `${npi} (${NPI[npi] || "reserved"})` });
};

function smBody(r, f) {
  f.push({ name: "service_type", value: JSON.stringify(r.cstr("service_type")) });
  addr(r, f, "source_addr"); f.push({ name: "source_addr", value: r.cstr("source_addr") });
  addr(r, f, "dest_addr"); f.push({ name: "destination_addr", value: r.cstr("destination_addr") });
  const esm = r.u8("esm_class");
  const esmNotes = [];
  if (esm & 0x40) esmNotes.push("UDH present");
  if ((esm & 0x3c) === 0x04) esmNotes.push("delivery receipt");
  f.push({ name: "esm_class", value: `${hex(esm, 2)}${esmNotes.length ? " (" + esmNotes.join(", ") + ")" : ""}` });
  f.push({ name: "protocol_id", value: `${r.u8("protocol_id")}` });
  f.push({ name: "priority_flag", value: `${r.u8("priority_flag")}` });
  f.push({ name: "schedule_delivery_time", value: JSON.stringify(r.cstr("schedule_delivery_time")) });
  f.push({ name: "validity_period", value: JSON.stringify(r.cstr("validity_period")) });
  const rd = r.u8("registered_delivery");
  f.push({ name: "registered_delivery", value: `${rd}${rd & 1 ? " (final delivery receipt requested)" : ""}` });
  f.push({ name: "replace_if_present_flag", value: `${r.u8("replace_if_present_flag")}` });
  const dc = r.u8("data_coding");
  f.push({ name: "data_coding", value: `${hex(dc, 2)} (${DATA_CODING[dc] || "other"})` });
  f.push({ name: "sm_default_msg_id", value: `${r.u8("sm_default_msg_id")}` });
  const len = r.u8("sm_length");
  f.push({ name: "sm_length", value: `${len}` });
  let sm = r.bytes(len, "short_message");
  if (esm & 0x40 && sm.length) {
    const udhl = sm[0];
    f.push({ name: "UDH", value: bytesHex(sm.slice(0, udhl + 1)) + (sm[1] === 0 && udhl === 5 ? ` (part ${sm[5]} of ${sm[4]}, ref ${sm[3]})` : "") });
    sm = sm.slice(udhl + 1);
  }
  f.push({ name: "short_message", value: len ? decodeText(sm, dc) : "(empty: text may be in message_payload)", text: true });
}

export function decodePdu(bytes) {
  if (bytes.length < 16) throw new Error(`A PDU is at least 16 bytes (the header); got ${bytes.length}.`);
  const u32 = (o) => ((bytes[o] << 24) >>> 0) + (bytes[o + 1] << 16) + (bytes[o + 2] << 8) + bytes[o + 3];
  const length = u32(0), id = u32(4), status = u32(8), seq = u32(12);
  const warnings = [];
  if (length !== bytes.length) warnings.push(`command_length says ${length} bytes but ${bytes.length} were supplied${length < bytes.length ? "; only the first PDU is decoded" : ""}.`);
  const end = Math.min(length, bytes.length);
  const name = COMMANDS[id] || "unknown command";
  const header = [
    { name: "command_length", value: `${length}` },
    { name: "command_id", value: `${hex(id)} (${name})` },
    { name: "command_status", value: `${hex(status)} (${STATUSES[status] || (status >= 0x400 && status <= 0x4ff ? "vendor-specific error" : "reserved")})` },
    { name: "sequence_number", value: `${seq}` },
  ];
  const fields = [];
  const r = new Reader(bytes, 16, end);
  try {
    const base = id & 0x7fffffff;
    const resp = id >= 0x80000000;
    if ([1, 2, 9].includes(base) && !resp) {
      fields.push({ name: "system_id", value: r.cstr("system_id") });
      fields.push({ name: "password", value: "•".repeat(r.cstr("password").length) + " (hidden)" });
      fields.push({ name: "system_type", value: JSON.stringify(r.cstr("system_type")) });
      const v = r.u8("interface_version");
      fields.push({ name: "interface_version", value: `${hex(v, 2)} (v${v >> 4}.${v & 15})` });
      addr(r, fields, "addr");
      fields.push({ name: "address_range", value: JSON.stringify(r.cstr("address_range")) });
    } else if ([1, 2, 9].includes(base) && resp) {
      if (r.left()) fields.push({ name: "system_id", value: r.cstr("system_id") });
      readTlvs(r, fields);
    } else if ((base === 4 || base === 5) && !resp) {
      smBody(r, fields); readTlvs(r, fields);
    } else if ((base === 4 || base === 5 || base === 0x103) && resp) {
      if (r.left()) fields.push({ name: "message_id", value: JSON.stringify(r.cstr("message_id")) });
      readTlvs(r, fields);
    } else if (r.left()) {
      fields.push({ name: "body", value: bytesHex(r.bytes(r.left(), "body")), warn: true });
      if (base === 0x15 || base === 6 || id === 0x80000000) warnings.push(`${name} should have no body.`);
    }
  } catch (e) {
    warnings.push(e.message);
  }
  return { name, header, fields, warnings };
}

// ---- encoder for the examples ---------------------------------------------
const enc = new TextEncoder();
const cs = (s) => [...enc.encode(s), 0];
function pdu(id, seq, body = [], status = 0) {
  const len = 16 + body.length;
  const u = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  return bytesHex(new Uint8Array([...u(len), ...u(id), ...u(status), ...u(seq), ...body]));
}
const tlv = (tag, val) => [tag >> 8, tag & 255, val.length >> 8, val.length & 255, ...val];

export const EXAMPLES = {
  submit_sm: pdu(4, 2, [
    ...cs(""), 5, 0, ...cs("MYBRAND"), 1, 1, ...cs("447700900123"), 0, 0, 0, ...cs(""), ...cs(""), 1, 0, 0, 0,
    ...(() => { const t = [...enc.encode("Your code is 482913")]; return [t.length, ...t]; })(),
  ]),
  deliver_sm_receipt: pdu(5, 7, [
    ...cs(""), 1, 1, ...cs("447700900123"), 5, 0, ...cs("MYBRAND"), 4, 0, 0, ...cs(""), ...cs(""), 0, 0, 0, 0,
    ...(() => { const t = [...enc.encode("id:0A1B2C3D sub:001 dlvrd:001 submit date:2612051020 done date:2612051020 stat:DELIVRD err:000 text:")]; return [t.length, ...t]; })(),
    ...tlv(0x001e, cs("0A1B2C3D")), ...tlv(0x0427, [2]),
  ]),
  bind_transceiver: pdu(9, 1, [...cs("YOUR_SYSTEM_ID"), ...cs("secret12"), ...cs(""), 0x34, 0, 0, ...cs("")]),
  submit_sm_resp_throttled: pdu(0x80000004, 2, [], 0x58),
  enquire_link: pdu(0x15, 9),
};
