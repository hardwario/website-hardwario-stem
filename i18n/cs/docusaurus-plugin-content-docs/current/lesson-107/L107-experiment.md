---
slug: iot-light-monitor-experiment
title: Experiment
description: "Experiment k lekci L107: studenti spárují tlačítko s ovladačem LED pásku a nastaví, aby pásek po stisku zmodral a při teplotě nad 25 °C zčervenal."
title_meta: "Experiment (L107: IoT osvětlení)"
---
import Image from '@theme/IdealImage';

**Časová dotace**: 10 min. 

## IoT tlačítkem ovládáme LED pásek

### Popis experimentu

V experimentu budeme LED pásek ovládat tlačítkem a podle naměřené teploty. Naučíme se také pracovat s barevným modelem RGB.

### Kroky experimentu

1. Postavení tlačítka  
2. Postavení ovladače LED pásku
3. Připojení tlačítka a ovladače k aplikaci TOWER Playground
4. Nastavení ovládání LED pásku

### Postavení tlačítka

**Moduly v sestavě:**
* Core Module
* Mini Battery Module
* Push Button Module
  
<div class="container">
  <div class="row">
    <Image img={require('./push-button-canvas.webp')} alt="Rozložené díly sestavy: Core Module, Mini Battery Module, kryt s tlačítkem, O-kroužky a oranžová krabička"/>
  </div>
</div>

**Postavte si jednotku podle videonávodu:**

<div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
  <iframe
    src="https://www.youtube.com/embed/OCPPKXzCBg0?si=3rdvwsJo1E5zU_fb"
    title="YouTube video player"
    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    referrerPolicy="strict-origin-when-cross-origin"
  />
</div>

### Postavení ovladače LED pásku

**Moduly v sestavě:**

* Core Module
* Power Module
* LED pásek

<div class="container">
  <div class="row">
    <Image img={require('./push-button-canvas.webp')} alt="Rozložené díly sestavy: Core Module, Mini Battery Module, kryt s tlačítkem, O-kroužky a oranžová krabička"/>
  </div>
</div>

**Postavte si jednotku podle videonávodu:**

<div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
  <iframe
   src="https://www.youtube.com/embed/idxAoc2q6O0?si=ngyG6Z1Jd1HGZTKZ"
    title="YouTube video player"
    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    referrerPolicy="strict-origin-when-cross-origin"
  />
</div>




## Připojení jednotek k aplikaci TOWER Playground

Aplikace musí být nainstalovaná a Radio Dongle i oba moduly Core Module potřebují svůj firmware. Obojí se dělá před lekcí, viz [Před lekcí](L107-introduction.md#before-the-lesson).

1. Zasuňte **Radio Dongle** do USB portu počítače
2. Otevřete TOWER Playground a počkejte, až bude v nabídce dole **Brána je online**
3. Vložte do tlačítka baterie
4. Otevřete **Uzly** a klikněte na **Spárovat uzel**
5. Držte tlačítko **5 sekund**, dokud LED nezačne rychle blikat, a pak ho pusťte. Když LED 2 sekundy svítí, je tlačítko spárované. Pojmenujte ho
6. Zapojte adaptér ovladače LED pásku do zásuvky a znovu klikněte na **Spárovat uzel**
7. Stejně držte **5 sekund** tlačítko na Core Module ovladače a ovladač pojmenujte

:::info

Na stránce **Přehled** každá karta ukazuje, co jednotka umí. Na kartě ovladače zapněte **LED pásek** a ručně vyzkoušejte jeho efekty a barvy.

:::

### Zobrazení počtu stisknutí a teploty tlačítka

Pokud máte v aplikaci flow z lekce [L103: IoT tlačítko](../lesson-103/L103-experiment.md), tuto část přeskočte.

1. Otevřete **Flows**
2. V nabídce editoru (vpravo nahoře) zvolte **Import**, vložte tento flow a potvrďte tlačítkem **Import**:

```json
[{"id":"iot-button","type":"tab","label":"IoT tlačítko","disabled":false,"info":"","env":[]},{"id":"iot-button-group","type":"ui-group","name":"IoT tlačítko","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"iot-button-event","type":"mqtt in","z":"iot-button","name":"","topic":"tower/nodes/+/event/button","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["iot-button-presses"]]},{"id":"iot-button-presses","type":"ui-text","z":"iot-button","group":"iot-button-group","order":1,"width":"6","height":"1","name":"","label":"Počet stisků","value":"payload.count","valueType":"msg","format":"{{msg.payload}}","layout":"row-spread","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":490,"y":80,"wires":[]},{"id":"iot-button-state","type":"mqtt in","z":"iot-button","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":160,"wires":[["iot-button-temperature"]]},{"id":"iot-button-temperature","type":"ui-text","z":"iot-button","group":"iot-button-group","order":2,"width":"6","height":"1","name":"","label":"Teplota (°C)","value":"payload.value","valueType":"msg","format":"{{msg.payload}}","layout":"row-spread","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":490,"y":160,"wires":[]}]
```

3. Změny potvrďte tlačítkem **Deploy**
4. Nad editorem se přepněte na **Dashboard**. Uvidíte počet stisknutí tlačítka a jeho teplotu

:::info

Pozn.:
1. Chcete-li vidět novou teplotu dřív, podržte tlačítko v ruce nebo na něj dýchněte.
2. Stisknutí hlásí tlačítko okamžitě. Teplotu měří každou minutu a odesílá ji nejpozději každých 15 minut.
3. Pokud se teplota od posledního odeslání změní alespoň o 0,5 °C, tlačítko ji odešle hned po změření.

:::

### Nastavení ovládání LED pásku

1. Otevřete **Flows**
2. Importujte tento **flow**:

```json
[{"id":"led","type":"tab","label":"LED pásek","disabled":false,"info":"","env":[]},{"id":"led-button","type":"mqtt in","z":"led","name":"","topic":"tower/nodes/+/event/button","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["led-blue"]]},{"id":"led-blue","type":"change","z":"led","name":"modrá","rules":[{"t":"set","p":"payload","pt":"msg","to":"#0000ff","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":620,"y":80,"wires":[["led-each"]]},{"id":"led-temperature","type":"mqtt in","z":"led","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":160,"wires":[["led-limit"]]},{"id":"led-limit","type":"switch","z":"led","name":"nad 25 °C?","property":"payload.value","propertyType":"msg","rules":[{"t":"gt","v":"25","vt":"num"}],"checkall":"false","repair":false,"outputs":1,"x":460,"y":160,"wires":[["led-red"]]},{"id":"led-red","type":"change","z":"led","name":"červená","rules":[{"t":"set","p":"payload","pt":"msg","to":"#ff0000","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":620,"y":160,"wires":[["led-each"]]},{"id":"led-each","type":"function","z":"led","name":"každý pásek","func":"// msg.payload je barva: rozsvítí se v ní každý LED pásek.\nconst known = flow.get(\"known\") || {};\nconst set = (addr, what, value) => ({ topic: `tower/nodes/${addr}/set/${what}`, payload: { value } });\nreturn [Object.keys(known).flatMap((addr) => [\n    set(addr, \"strip-effect\", \"solid\"),\n    set(addr, \"strip-color\", msg.payload),\n    set(addr, \"strip\", true),\n])];","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":790,"y":120,"wires":[["led-set"]]},{"id":"led-set","type":"mqtt out","z":"led","name":"rozsvítit","topic":"","qos":"1","retain":"false","respTopic":"","contentType":"","userProps":"","correl":"","expiry":"","broker":"tower-broker","x":950,"y":120,"wires":[]},{"id":"led-known","type":"mqtt in","z":"led","name":"","topic":"tower/nodes/+/state/strip","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":240,"wires":[["led-remember"]]},{"id":"led-remember","type":"function","z":"led","name":"zapamatovat pásky","func":"// Prázdná zpráva říká, že byl uzel odebrán.\nconst known = flow.get(\"known\") || {};\nconst addr = msg.topic.split(\"/\").slice(-3)[0];\nif (typeof msg.payload.value === \"boolean\") known[addr] = true;\nelse delete known[addr];\nflow.set(\"known\", known);","outputs":0,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":480,"y":240,"wires":[]}]
```

3. Změny potvrďte tlačítkem **Deploy**

<div class="container">
  <div class="row">
    <Image img={require('./led-strip-flow.webp')} alt="Flow LED pásek v Node-RED: tlačítko vede do bloku modrá, teplota nad 25 °C do bloku červená a oba do bloku každý pásek"/>
  </div>
</div>

4. Flow je teď nastavený tak, že když teplota překročí 25 °C, LED pásek se rozsvítí červeně, a po stisknutí tlačítka modře.
5. Pokud vše funguje, barva LED pásku se mění podle nastavených podmínek.

### Jak flow funguje

* Bloky **modrá** a **červená** nastavují barvu. Zapisuje se v modelu RGB jako `#rrggbb`: dvě šestnáctkové číslice pro červenou, dvě pro zelenou a dvě pro modrou, každá dvojice od `00` (nesvítí) do `ff` (svítí naplno). Dvakrát na blok klikněte a zkuste vlastní barvu.
* Blok **každý pásek** pošle barvu ovladači: vybere efekt, který svítí jednou barvou, nastaví barvu a pásek zapne. Topicy, které k tomu používá, uvidíte v aplikaci na stránce **Zprávy**.
* Blok **zapamatovat pásky** zjistí, které ovladače máte, a flow tak funguje s každou sadou.
