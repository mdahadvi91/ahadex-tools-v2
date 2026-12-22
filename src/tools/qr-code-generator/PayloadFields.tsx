/**
 * Dynamic conditional input form showing ONLY fields required for the active QR payload type.
 */

import { SOCIAL_PLATFORM_BASES } from './engine';
import type { QrToolTranslation } from './translations';
import type { AllPayloadState, QrPayloadType, SocialPlatform, WifiEncryption } from './types';

interface PayloadFieldsProps {
  activeType: QrPayloadType;
  state: AllPayloadState;
  labels: QrToolTranslation['ui']['fields'];
  onChange: <K extends QrPayloadType>(type: K, patch: Partial<AllPayloadState[K]>) => void;
}

const INPUT_CLASS =
  'mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white/95 px-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none';
const TEXTAREA_CLASS =
  'mt-1.5 w-full rounded-xl border border-slate-300 bg-white/95 p-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none';
const LABEL_CLASS = 'block text-xs font-semibold text-slate-800';

export default function PayloadFields({ activeType, state, labels, onChange }: PayloadFieldsProps) {
  switch (activeType) {
    case 'url':
      return (
        <div>
          <label htmlFor="qr-url-input" className={LABEL_CLASS}>
            {labels.urlLabel}
          </label>
          <input
            id="qr-url-input"
            type="url"
            dir="ltr"
            value={state.url.url}
            onChange={(e) => onChange('url', { url: e.target.value })}
            placeholder={labels.urlPlaceholder}
            className={INPUT_CLASS}
          />
        </div>
      );

    case 'phone':
      return (
        <div>
          <label htmlFor="qr-phone-input" className={LABEL_CLASS}>
            {labels.phoneLabel}
          </label>
          <input
            id="qr-phone-input"
            type="tel"
            dir="ltr"
            value={state.phone.phone}
            onChange={(e) => onChange('phone', { phone: e.target.value })}
            placeholder={labels.phonePlaceholder}
            className={INPUT_CLASS}
          />
        </div>
      );

    case 'whatsapp':
      return (
        <div className="space-y-4">
          <div>
            <label htmlFor="qr-wa-phone" className={LABEL_CLASS}>
              {labels.waPhoneLabel}
            </label>
            <input
              id="qr-wa-phone"
              type="tel"
              dir="ltr"
              value={state.whatsapp.phone}
              onChange={(e) => onChange('whatsapp', { phone: e.target.value })}
              placeholder={labels.phonePlaceholder}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-wa-message" className={LABEL_CLASS}>
              {labels.waMessageLabel}
            </label>
            <textarea
              id="qr-wa-message"
              rows={2}
              value={state.whatsapp.message}
              onChange={(e) => onChange('whatsapp', { message: e.target.value })}
              placeholder={labels.waMessagePlaceholder}
              className={TEXTAREA_CLASS}
            />
          </div>
        </div>
      );

    case 'text':
      return (
        <div>
          <label htmlFor="qr-text-input" className={LABEL_CLASS}>
            {labels.textLabel}
          </label>
          <textarea
            id="qr-text-input"
            rows={4}
            value={state.text.text}
            onChange={(e) => onChange('text', { text: e.target.value })}
            placeholder={labels.textPlaceholder}
            className={TEXTAREA_CLASS}
          />
        </div>
      );

    case 'email':
      return (
        <div className="space-y-4">
          <div>
            <label htmlFor="qr-email-to" className={LABEL_CLASS}>
              {labels.emailToLabel}
            </label>
            <input
              id="qr-email-to"
              type="email"
              dir="ltr"
              value={state.email.to}
              onChange={(e) => onChange('email', { to: e.target.value })}
              placeholder={labels.emailToPlaceholder}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-email-subject" className={LABEL_CLASS}>
              {labels.emailSubjectLabel}
            </label>
            <input
              id="qr-email-subject"
              type="text"
              value={state.email.subject}
              onChange={(e) => onChange('email', { subject: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-email-body" className={LABEL_CLASS}>
              {labels.emailBodyLabel}
            </label>
            <textarea
              id="qr-email-body"
              rows={3}
              value={state.email.body}
              onChange={(e) => onChange('email', { body: e.target.value })}
              className={TEXTAREA_CLASS}
            />
          </div>
        </div>
      );

    case 'sms':
      return (
        <div className="space-y-4">
          <div>
            <label htmlFor="qr-sms-phone" className={LABEL_CLASS}>
              {labels.smsPhoneLabel}
            </label>
            <input
              id="qr-sms-phone"
              type="tel"
              dir="ltr"
              value={state.sms.phone}
              onChange={(e) => onChange('sms', { phone: e.target.value })}
              placeholder={labels.phonePlaceholder}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-sms-message" className={LABEL_CLASS}>
              {labels.smsMessageLabel}
            </label>
            <textarea
              id="qr-sms-message"
              rows={2}
              value={state.sms.message}
              onChange={(e) => onChange('sms', { message: e.target.value })}
              className={TEXTAREA_CLASS}
            />
          </div>
        </div>
      );

    case 'wifi':
      return (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="qr-wifi-ssid" className={LABEL_CLASS}>
                {labels.wifiSsidLabel}
              </label>
              <input
                id="qr-wifi-ssid"
                type="text"
                dir="ltr"
                value={state.wifi.ssid}
                onChange={(e) => onChange('wifi', { ssid: e.target.value })}
                placeholder={labels.wifiSsidPlaceholder}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="qr-wifi-enc" className={LABEL_CLASS}>
                {labels.wifiEncryptionLabel}
              </label>
              <select
                id="qr-wifi-enc"
                value={state.wifi.encryption}
                onChange={(e) => onChange('wifi', { encryption: e.target.value as WifiEncryption })}
                className={INPUT_CLASS}
              >
                <option value="WPA">{labels.wifiEncWpa}</option>
                <option value="WEP">{labels.wifiEncWep}</option>
                <option value="nopass">{labels.wifiEncNone}</option>
              </select>
            </div>
          </div>
          {state.wifi.encryption !== 'nopass' && (
            <div>
              <label htmlFor="qr-wifi-password" className={LABEL_CLASS}>
                {labels.wifiPasswordLabel}
              </label>
              <input
                id="qr-wifi-password"
                type="text"
                dir="ltr"
                value={state.wifi.password}
                onChange={(e) => onChange('wifi', { password: e.target.value })}
                autoComplete="off"
                className={INPUT_CLASS}
              />
            </div>
          )}
          <label className="inline-flex min-h-8 cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
            <input
              type="checkbox"
              checked={state.wifi.hidden}
              onChange={(e) => onChange('wifi', { hidden: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-600"
            />
            {labels.wifiHiddenLabel}
          </label>
        </div>
      );

    case 'vcard':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="qr-vcard-name" className={LABEL_CLASS}>
              {labels.vcardNameLabel}
            </label>
            <input
              id="qr-vcard-name"
              type="text"
              value={state.vcard.fullName}
              onChange={(e) => onChange('vcard', { fullName: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-vcard-org" className={LABEL_CLASS}>
              {labels.vcardOrgLabel}
            </label>
            <input
              id="qr-vcard-org"
              type="text"
              value={state.vcard.organization}
              onChange={(e) => onChange('vcard', { organization: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-vcard-title" className={LABEL_CLASS}>
              {labels.vcardTitleLabel}
            </label>
            <input
              id="qr-vcard-title"
              type="text"
              value={state.vcard.jobTitle}
              onChange={(e) => onChange('vcard', { jobTitle: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-vcard-phone" className={LABEL_CLASS}>
              {labels.vcardPhoneLabel}
            </label>
            <input
              id="qr-vcard-phone"
              type="tel"
              dir="ltr"
              value={state.vcard.phone}
              onChange={(e) => onChange('vcard', { phone: e.target.value })}
              placeholder={labels.phonePlaceholder}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-vcard-email" className={LABEL_CLASS}>
              {labels.vcardEmailLabel}
            </label>
            <input
              id="qr-vcard-email"
              type="email"
              dir="ltr"
              value={state.vcard.email}
              onChange={(e) => onChange('vcard', { email: e.target.value })}
              placeholder={labels.emailToPlaceholder}
              className={INPUT_CLASS}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="qr-vcard-site" className={LABEL_CLASS}>
              {labels.vcardWebsiteLabel}
            </label>
            <input
              id="qr-vcard-site"
              type="url"
              dir="ltr"
              value={state.vcard.website}
              onChange={(e) => onChange('vcard', { website: e.target.value })}
              placeholder={labels.urlPlaceholder}
              className={INPUT_CLASS}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="qr-vcard-address" className={LABEL_CLASS}>
              {labels.vcardAddressLabel}
            </label>
            <input
              id="qr-vcard-address"
              type="text"
              value={state.vcard.address}
              onChange={(e) => onChange('vcard', { address: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      );

    case 'location':
      return (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="qr-loc-lat" className={LABEL_CLASS}>
                {labels.locLatLabel}
              </label>
              <input
                id="qr-loc-lat"
                type="number"
                step="any"
                dir="ltr"
                value={state.location.latitude}
                onChange={(e) => onChange('location', { latitude: e.target.value })}
                placeholder="25.2048"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="qr-loc-lng" className={LABEL_CLASS}>
                {labels.locLngLabel}
              </label>
              <input
                id="qr-loc-lng"
                type="number"
                step="any"
                dir="ltr"
                value={state.location.longitude}
                onChange={(e) => onChange('location', { longitude: e.target.value })}
                placeholder="55.2708"
                className={INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label htmlFor="qr-loc-label" className={LABEL_CLASS}>
              {labels.locLabelField}
            </label>
            <input
              id="qr-loc-label"
              type="text"
              value={state.location.label}
              onChange={(e) => onChange('location', { label: e.target.value })}
              placeholder={labels.locLabelPlaceholder}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      );

    case 'event':
      return (
        <div className="space-y-4">
          <div>
            <label htmlFor="qr-evt-title" className={LABEL_CLASS}>
              {labels.evtTitleLabel}
            </label>
            <input
              id="qr-evt-title"
              type="text"
              value={state.event.title}
              onChange={(e) => onChange('event', { title: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="qr-evt-start" className={LABEL_CLASS}>
                {labels.evtStartLabel}
              </label>
              <input
                id="qr-evt-start"
                type="datetime-local"
                dir="ltr"
                value={state.event.start}
                onChange={(e) => onChange('event', { start: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="qr-evt-end" className={LABEL_CLASS}>
                {labels.evtEndLabel}
              </label>
              <input
                id="qr-evt-end"
                type="datetime-local"
                dir="ltr"
                value={state.event.end}
                onChange={(e) => onChange('event', { end: e.target.value })}
                className={INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label htmlFor="qr-evt-location" className={LABEL_CLASS}>
              {labels.evtLocationLabel}
            </label>
            <input
              id="qr-evt-location"
              type="text"
              value={state.event.location}
              onChange={(e) => onChange('event', { location: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-evt-desc" className={LABEL_CLASS}>
              {labels.evtDescLabel}
            </label>
            <textarea
              id="qr-evt-desc"
              rows={2}
              value={state.event.description}
              onChange={(e) => onChange('event', { description: e.target.value })}
              className={TEXTAREA_CLASS}
            />
          </div>
        </div>
      );

    case 'social': {
      const base = SOCIAL_PLATFORM_BASES[state.social.platform];
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qr-social-platform" className={LABEL_CLASS}>
              {labels.socialPlatformLabel}
            </label>
            <select
              id="qr-social-platform"
              value={state.social.platform}
              onChange={(e) => onChange('social', { platform: e.target.value as SocialPlatform })}
              className={INPUT_CLASS}
            >
              {(Object.keys(SOCIAL_PLATFORM_BASES) as SocialPlatform[]).map((platform) => (
                <option key={platform} value={platform}>
                  {SOCIAL_PLATFORM_BASES[platform].label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="qr-social-handle" className={LABEL_CLASS}>
              {labels.socialHandleLabel}
            </label>
            <input
              id="qr-social-handle"
              type="text"
              dir="ltr"
              value={state.social.handle}
              onChange={(e) => onChange('social', { handle: e.target.value })}
              placeholder={base.placeholder}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      );
    }

    case 'upi':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="qr-upi-id" className={LABEL_CLASS}>
              {labels.upiIdLabel}
            </label>
            <input
              id="qr-upi-id"
              type="text"
              dir="ltr"
              value={state.upi.upiId}
              onChange={(e) => onChange('upi', { upiId: e.target.value })}
              placeholder={labels.upiIdPlaceholder}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-upi-name" className={LABEL_CLASS}>
              {labels.upiNameLabel}
            </label>
            <input
              id="qr-upi-name"
              type="text"
              value={state.upi.payeeName}
              onChange={(e) => onChange('upi', { payeeName: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-upi-amount" className={LABEL_CLASS}>
              {labels.upiAmountLabel}
            </label>
            <input
              id="qr-upi-amount"
              type="number"
              min="1"
              step="0.01"
              dir="ltr"
              value={state.upi.amount}
              onChange={(e) => onChange('upi', { amount: e.target.value })}
              placeholder="150.00"
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="qr-upi-note" className={LABEL_CLASS}>
              {labels.upiNoteLabel}
            </label>
            <input
              id="qr-upi-note"
              type="text"
              value={state.upi.note}
              onChange={(e) => onChange('upi', { note: e.target.value })}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      );
  }
}
