(function () {
  'use strict';

  // Do not send telemetry from local previews, file URLs, or local-only data sessions.
  if (!/^https?:$/.test(window.location.protocol)
      || /^(localhost|127\.0\.0\.1|::1|\[::1\])$/.test(window.location.hostname)) return;

  const measurementId = 'G-R7C8CHD45C';
  const dataLayer = window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);
}());
