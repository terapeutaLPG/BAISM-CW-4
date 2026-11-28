@'
# BAISM-CW-4 — Frida dynamic bypasses for MobileSecLab

Dwa hooki Fridy demonstrujące dynamiczną manipulację działającą aplikacją Android
(`com.mobilesec.lab`, cel: *MobileSecLab*) bez modyfikowania jej kodu/APK.

## Pliki

| Plik | Co robi |
|---|---|
| `root_bypass.js` | Podmienia implementację `RootDetector.isDeviceRooted()` tak, aby zawsze zwracała `false` (ominięcie wykrywania roota). |
| `url_bypass.js` | Podmienia implementację `Networking.prepareUrlToSendDataToSecureServer()` tak, aby zwracany URL wskazywał na `https://my.evil.tld/v1/auth?` zamiast na `https://www.securecopanyserver.pl/...`, zachowując oryginalny `secret` (odczytany refleksją z prywatnego pola).

## Cel / klasy docelowe

Z dekompilacji `MainActivity.kt`:

```kotlin
private object RootDetector {
    fun isDeviceRooted(): Boolean { ... }   // zawsze zwraca true
}

private class Networking {
    private val secret = "..."              // base64
    fun prepareUrlToSendDataToSecureServer(): String { ... }
}
```

## Uruchomienie

```bash
# 1. Zainstaluj frida-tools (venv + pip)
python3 -m venv .venv
source .venv/bin/activate
pip install frida-tools
frida --version

# 2. Wgraj i uruchom frida-server na emulatorze/urządzeniu
#    (adb push + chmod +x + nohup .../frida-server &)

# 3. Zbuduj i zainstaluj aplikację MobileSecLab na emulatorze/urządzeniu

# 4. Podepnij hook do działającej aplikacji:
frida -U -n "MobileSec Lab" -l root_bypass.js
frida -U -n "MobileSec Lab" -l url_bypass.js
```

Po kliknięciu przycisku w aplikacji w konsoli Fridy pojawią się logi
`[root_bypass]` / `[url_bypass]`, a tekst w UI aplikacji pokaże
"Wygląda jak bezpieczne środowisko" zamiast komunikatu o wykryciu roota,
a wysyłany URL wskaże na `my.evil.tld` zamiast oryginalnego serwera.

## Uwaga do treści zadania

Zadanie wspomina o funkcji `isRootDetected` — w dostarczonym projekcie
metoda nazywa się `isDeviceRooted()` (ta sama rola: zwraca `true`/`false`
mówiące, czy urządzenie jest rootowane). Hook powyżej celuje w rzeczywistą
nazwę metody z kodu źródłowego.

Oryginalna treść zadania znajduje się w README na branchu `main`.
'@ | Out-File -Encoding utf8 README.md