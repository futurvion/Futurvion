# AdSense setup

AdSense is optional and disabled unless the public publisher ID, enable switch, consent-ready switch, and an eligible blog article slot are configured. Set `VITE_ADSENSE_CLIENT_ID`, `VITE_ADSENSE_ENABLED=true`, `VITE_ADSENSE_CONSENT_READY=true`, and one or both blog slot IDs in `.env` before building. Legacy `NEXT_PUBLIC_*` names are accepted during migration. The script loads on blog articles only after advertising consent. Blog listing and other pages do not show ads.

These values are public build configuration. When a publisher ID is set, the prerendered marketing pages include the `google-adsense-account` verification tag even when ads are disabled. Review the deployed privacy policy and your consent setup before enabling ads. Publisher approval and live ad delivery must be verified on the deployed domain.
