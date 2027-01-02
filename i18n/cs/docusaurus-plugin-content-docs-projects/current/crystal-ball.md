---
slug: crystal-ball
title: Věštecká koule
description: "Věštecká koule: po zatřesení Sadou Start vybere uzel function v Node-RED náhodně jednu ze čtyř odpovědí, zobrazí ji a přečte nahlas."
---
import Image from '@theme/IdealImage';

## Úvod

I mladí programátoři chtějí vědět, co je v budoucnu čeká. Krabička vám to prozradí. IoT magie odpoví na všechny otázky, které se vám honí hlavou. 🔮 😱

V tomto projektu se naučíte udělat z krabičky věšteckou kouli neboli **magic 8-ball**. ️🎱 Nastavíte ji tak, aby při zatřesení náhodně zvolila jednu z možností.

Budete potřebovat **krabičku s tlačítkem a USB dongle**. Vystačíte si tedy se základní [**Sadou Start**](https://www.hardwario.store/cs/tower/start-set) od HARDWARIO.


## Rozjeďte to v Node-RED

1. Sadu Start sestavte a [spárujte](https://docs.hardwario.com/tower/previous-generation/#pairing-a-node). Do modulu Core Module potřebujete firmware [**twr-radio-8-ball**](https://github.com/SmejkalJakub/twr-radio-8-ball/releases/download/v1.1.1/twr-radio-8-ball-v1.1.1.bin) ([jak ho nahrát](https://docs.hardwario.com/tower/previous-generation/#installing-firmware)).

Po nahrání firmwaru uvidíte, že se Alias vašeho zařízení na záložce Devices změnil na **Future teller**.

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-1.webp')} loading="eager" alt="Záložka Devices v Playgroundu se spárovaným zařízením pod aliasem future-teller:0"/> </div> </div>

2. V Playgroundu klikněte na **záložku Functions**, kde je programovací plocha.
3. Na plochu umístěte uzel **mqtt in** ze sekce **network**.

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-2.webp')} alt="Uzel mqtt in zvýrazněný v paletě a uzel mqtt umístěný na ploše"/> </div> </div>

4. Na uzel dvakrát klikněte a nastavte v něm klíčovou funkci, tedy věštění. 🔮 **Do pole Topic zkopírujte tento řádek**:


```
node/future-teller:0/future/trigger
```

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-3.webp')} alt="Dialog Edit mqtt in node se zvýrazněným polem Topic s tématem trigger uzlu future-teller"/> </div> </div>

Potvrďte tlačítkem **Done**.

## Přidejte náhodu

1. Krabička funguje tak, že vám vyhodí jednu z předem nastavených odpovědí, a to vždy **na základě náhody**. Teď ji nastavíme.

Náhodnou volbu naprogramujete jednoduchým JavaScriptem. Jak na to? Za uzel MQTT umístěte uzel **function**, který najdete ve stejnojmenné sekci.

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-4.webp')} alt="Uzel Function zvýrazněný v paletě a umístěný vedle uzlu MQTT future-teller"/> </div> </div>

2. Dvojklikem uzel otevřete. V řádku **Name** ho pojmenujte (třeba 8-ball). Na záložku **On Message** zkopírujte tento kód přesně tak, jak to vidíte na obrázku.


```js
var answers = ["Nejspíš ano", "S tím nepočítej", "Možná", "Určitě ano"]
var num = Math.floor(Math.random() * Math.floor(answers.length));
msg.payload = answers[num];
return msg;
```

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-5.webp')} alt="Dialog Edit function node pojmenovaný 8-ball s JavaScriptem náhodné odpovědi na záložce On Message"/> </div> </div>

Tento kód vybere **jednu ze čtyř možností**:

- Nejspíš ano,

- S tím nepočítej,

- Možná,

- Určitě ano.

Potvrďte tlačítkem **Done**.

3. Vedle uzlu 8-ball přidejte uzel **text** ze sekce **dashboard**.
4. V něm nastavte pole **Label** na Odpověď.

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-6.webp')} alt="Dialog Edit text node s Label nastaveným na Odpověď a textovým uzlem na ploše"/> </div> </div>

Potvrďte tlačítkem **Done**.

5. Přidejte na plochu ještě robota, který vám výsledek přečte nahlas. Bude to pořádně strašidelné. 🤖 Najdete ho jako uzel **audio out**, rovněž v sekci **dashboard**.

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-7.webp')} alt="Uzel audio out zvýrazněný v paletě dashboard a umístěný pod flow s odpovědí"/> </div> </div>

V uzlu nastavte hlas, který zprávu přečte.

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-8.webp')} alt="Dialog Edit audio out node s vybraným hlasem TTS, který odpověď přečte nahlas"/> </div> </div>

Potvrďte tlačítkem **Done**.

6. **Uzly propojte** podle obrázku.

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-9.webp')} alt="Propojené uzly MQTT, 8-ball, text a audio out, se zvýrazněným tlačítkem Deploy"/> </div> </div>

Flow spusťte tlačítkem **Deploy** vpravo nahoře.

## Nechť osud promluví

1. Zvedněte svou mocnou krabičku a **položte jí otázku**, která vás pálí. Třeba:

- Bude mi David z vyššího ročníku opětovat lásku?

- Budou zítra ve škole k obědu borůvkové knedlíky?

- Stanu se jednou úspěšným cirkusovým umělcem?

- Vyjde ráno slunce?

- Naučím se konečně jíst hůlkami?

- Budu jednou pracovat v Googlu?

- Mám si nabarvit vlasy nazeleno?

2. **Zatřeste krabičkou** a v Playgroundu na záložce Dashboard se dozvíte odpověď. ️🎱 Nezapomeňte si zapnout reproduktory, odpověď totiž i uslyšíte. Aleluja!

<div class="container"> <div class="row"> <Image img={require('./img/crystal-ball/crystal-ball-10.webp')} alt="Dlaždice Odpověď na Dashboardu s vylosovanou odpovědí Nejspíš ano"/> </div> </div>

P. S. Krabička nezaručuje, že je její odpověď správná. 🤡
