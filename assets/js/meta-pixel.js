/* Meta pixel loader (JC Savoy). Added Dec 26, 2026.
   Runs only on jcsavoy.com, only for visitors whose device time zone is in the US,
   and never on JC's own browsers (?me), with Global Privacy Control on,
   or when the page address contains an email address. */
(function () {
  var ID = '1572672281190647';
  var US = /^(US\/|America\/(New_York|Detroit|Chicago|Menominee|Denver|Boise|Phoenix|Los_Angeles|Anchorage|Juneau|Sitka|Metlakatla|Yakutat|Nome|Adak|Indianapolis|Louisville|Fort_Wayne|Shiprock|Puerto_Rico|Indiana\/|Kentucky\/|North_Dakota\/)|Pacific\/Honolulu)/;
  try {
    if (!/^(www\.)?jcsavoy\.com$/.test(location.hostname)) return;
    if (!US.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '')) return;
    if (navigator.globalPrivacyControl) return;
    if (/@|%40/i.test(location.search + location.hash)) return;
    if (/[?&]me(=|&|$)/.test(location.search)) return;
    if (localStorage.getItem('jcs-owner') === '1' && !/[?&]notme(=|&|$)/.test(location.search)) return;
  } catch (e) { return; }
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('set', 'autoConfig', false, ID); // no automatic reading of buttons or forms
  fbq('init', ID);
  fbq('track', 'PageView');
})();
