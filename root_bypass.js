Java.perform(function () {
    var RootDetector = Java.use('com.mobilesec.lab.RootDetector');

    RootDetector.isDeviceRooted.implementation = function () {
        console.log('[root_bypass] isDeviceRooted() called -> forcing return value to false');
        return false;
    };

    console.log('[root_bypass] Hook installed on com.mobilesec.lab.RootDetector.isDeviceRooted()');
});
