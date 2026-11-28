# SPRAWOZDANIE (czytać uważnie wytyczne):

FORMAT -> .pdf
NAZWA -> BAISM*<NumerCwiczenia>*<NumerIndeksu>_<Imie>_<Nazwisko>
STRONA TYTUŁOWA:

1. Nazwa przedmiotu
2. <Imię nazwisko indeks>
3. Zadanie <Numer ćwiczenia>
4. Source code <LINK DO PUBLICZNEGO PROJEKTU GITHUB>

# SOURCE CODE:

Source code projektu ma być wrzucony na publiczne repozytorium GitHub i na pierwszej stronie sprawozdania podlinkowany.

## Nazwa projektu na GitHub: BAISM-CW-<NumerCwiczenia> (patrz na nazwe zadania, na końcu jest zawsze numer ćwiczenia)

## W tym wypadku to co należy wstawić na GitHuba to kod bypassów w języku JS

# TREŚĆ ZADANIA

1. Rozpakuj i przejrzyj pliki MobileSecLab - zapoznaj się, co robi ta aplikacja.
   W środku jest aplikacja na Androida oraz Frida-server (domyślnie pod arm64 jeśli masz inne środowisko to wejdź na https://github.com/frida/frida/releases i znajdź frida-server-android pod architekturę emulatora z którego korzystasz)

2. Zainstaluj Frida-tools. Mozesz to zrobic przez homebrew, pipx albo uruchomić wirtualne środowisko pythona i wtedy pip. Wybierz według preferencji.

Przykład z venv + pip

```
python3 -m venv .venv
source .venv/bin/activate
pip install frida-tools
frida --version
```

3. Dowiedz się jak uruchomić fridę i napisać swojego pierwszego Hooka.

Podpowiedzi - polecam się zapoznać:
https://medium.com/@briskinfosec/getting-started-with-frida-de44d932ae7
https://medium.com/@ch3tanbug/mastering-runtime-hooking-with-frida-real-world-challenges-explained-part-1-17a7f57ea87b
https://stackoverflow.com/questions/48480980/print-stacktrace-using-frida/48521475#48521475
https://mas.owasp.org/MASTG/tools/android/MASTG-TOOL-0001/#tracing-native-libraries-with-frida-trace

Twoim zadanie jest "zhackować" aplikację - dynamicznie podmienić implementacje dwóch funkcji.

4. Pierwsze to obejście "detekcji" root. Napisz taki hook, który wykryje użycie isRootDetected i podmieni zwracaną wartość z TRUE na FALSE.

5. Drugi hook, to podmiana URL na który jest wysyłany secret. Domyślnie jest tam ""https://www.securecopanyserver.pl/v1/auth?" podmień go tak aby przygotowany url zmienił adres na "https://my.evil.tld/v1/auth?" + secret. To symulacja jak by hacker wyciągał dane i słał na swój przygotowany serwer. Możesz wykorzystać refleksje, aby to osiągnąć.

Do oddania jest sprawozdanie z wszystkich kroków, które wykonano - udokumentowane screenami, komendami przemyśleniami i najważniejsze...WNIOSKAMI. Do tego kody obu bypassów w języku Javascript.
