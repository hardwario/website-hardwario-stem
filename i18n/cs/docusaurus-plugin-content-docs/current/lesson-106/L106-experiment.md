---
slug: iot-vibration-monitor-experiment
title: Experiment
description: "Experiment k lekci L106: do IoT tlačítka studenti nahrají firmware pro monitoring vibrací, zobrazí graf vibrací a nastaví upozornění na překročení limitu."
title_meta: "Experiment (L106: IoT monitor vibrací)"
---
import Image from '@theme/IdealImage';

**Časová dotace**: 10 min. 

## Monitorujeme otřesy IoT tlačítka

### Popis experimentu

Ze stavebnice HARDWARIO si postavíme IoT tlačítko. Zařízení bude hlásit překročení nastaveného limitu vibrací a s touto informací budeme dál pracovat. 

Tlačítko bude komunikovat bezdrátově s Radio Dongle zasunutým do USB portu počítače. Překročení limitu zobrazíme v aplikaci TOWER Playground, konkrétně na dashboardu vestavěné aplikace Node-RED. 

## Kroky experimentu

1. Postavení tlačítka  
2. Připojení tlačítka k aplikaci TOWER Playground
3. Zobrazení grafu naměřené úrovně vibrací
4. Nastavení upozornění při překročení limitu vibrací

### Postavení tlačítka

**Moduly v sestavě:**

* Core Module
* Mini Battery Module
* Push Button Module

<div class="container">
  <div class="row">
    <Image img={require('./push-button-canvas.webp')} alt="Díly tlačítkové sestavy: Core Module, Mini Battery Module, kryt s tlačítkem, O-kroužky a oranžová krabička"/>
  </div>
</div>

Postavte si jednotku podle [videonávodu](https://www.youtube.com/watch?v=OCPPKXzCBg0)

### Připojení tlačítka k aplikaci TOWER Playground

Aplikace musí být nainstalovaná a Radio Dongle i Core Module potřebují svůj firmware. Obojí se dělá před lekcí, viz [Před lekcí](L106-introduction.md#before-the-lesson).

* Zasuňte **Radio Dongle** do USB portu počítače
* Otevřete TOWER Playground a počkejte, až bude v nabídce dole **Brána je online**
* Vložte do tlačítka baterie
* Otevřete **Uzly** a klikněte na **Spárovat uzel**
* Držte tlačítko **5 sekund**, dokud LED nezačne rychle blikat, a pak ho pusťte. Když LED 2 sekundy svítí, je tlačítko spárované.
* Pojmenujte tlačítko a otevřete **Přehled**. Zatřeste tlačítkem: na jeho kartě uvidíte vibrace.

#### Zobrazení vibrací v čase

* Otevřete **Flows**
* V nabídce editoru (vpravo nahoře) zvolte **Import**, vložte tento flow a potvrďte tlačítkem **Import**:

```json
[{"id":"vibration","type":"tab","label":"Vibrace","disabled":false,"info":"","env":[]},{"id":"vibration-group","type":"ui-group","name":"Vibrace","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"vibration-in","type":"mqtt in","z":"vibration","name":"","topic":"tower/nodes/+/state/vibration","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["vibration-chart"]]},{"id":"vibration-chart","type":"ui-chart","z":"vibration","name":"","group":"vibration-group","label":"Vibrace (m/s²)","order":1,"chartType":"line","category":"Vibrace (m/s²)","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload.value","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#0d74ce","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":510,"y":80,"wires":[[]]}]
```

* Změny potvrďte tlačítkem **Deploy**

<div class="container">
  <div class="row">
    <Image img={require('./vibration-flow.webp')} alt="Flow Vibrace v Node-RED: topic vibrací spojený s grafem"/>
  </div>
</div>

* Nad editorem se přepněte na **Dashboard**. Několikrát tlačítkem zatřeste a sledujte, jak se úroveň vibrací mění v čase

<div class="container">
  <div class="row">
    <Image img={require('./vibration-dashboard.webp')} alt="Dashboard se spojnicovým grafem vibrací v m/s²"/>
  </div>
</div>

*Pozn.:*  
*1. Tlačítko měří vibrace každou minutu a také hned, když s ním prudce pohnete, nejvýš jednou za 10 sekund.*  
*2. V rámci jedné minuty odešle jen silnější otřes, než byl dosud nejsilnější.*  
*3. Chcete-li mít v grafu během lekce víc bodů, otevřete tlačítko na stránce **Uzly** a na záložce **Nastavení** zkraťte **Měřit každých**, například na 10 s. Pak tlačítko stiskněte, aby změnu hned přijalo.*

## Upozornění při překročení limitu

Experiment rozšíříme o upozornění, které se zobrazí po překročení nastavitelného limitu. Použijeme k tomu upozornění na našem dashboardu; limit vyhodnotí blok **switch**.

<div class="container">
  <div class="row">
    <Image img={require('./vibration-alert-flow.webp')} alt="Výsledný flow v Node-RED: topic vibrací vede do grafu a do bloku switch, který přes blok template spouští upozornění"/>
  </div>
</div>
*Výsledný flow s grafem vibrací a upozorněním při překročení limitu*


### Postup

1. V editoru se přepněte na záložku **Vibrace** a přidejte do flow blok **switch**.
2. Dvojklikem otevřete nastavení bloku. Do pole **Property** napište `payload.value`. V části s podmínkou vyberte **>=** (větší nebo rovno), typ hodnoty nastavte na **number** a zadejte svůj limit, například 2. Potvrďte **Done**.
3. Přidejte blok **template** ze sekce **function**. V jeho nastavení nahraďte text v poli **Template** zprávou, kterou chcete zobrazit, například `Vibrace nad limitem: {{payload.value}} m/s²`.
4. Přidejte blok **notification** ze sekce **dashboard**. V jeho nastavení vyberte v poli **UI** hodnotu **Dashboard**.
5. Propojte bloky v tomto pořadí: **mqtt in**, **switch**, **template**, **notification**. Flow spusťte tlačítkem **Deploy**.
6. Experimentujte a zkuste limit vibrací překročit.

<div class="container">
  <div class="row">
    <Image img={require('./vibration-alert-dashboard.webp')} alt="Dashboard s grafem vibrací a upozorněním Vibrace nad limitem: 4.37 m/s²"/>
  </div>
</div>

#### Výsledný flow:

```json
[{"id":"vibration-alert","type":"tab","label":"Vibrace a upozornění","disabled":false,"info":"","env":[]},{"id":"vibration-alert-group","type":"ui-group","name":"Vibrace a upozornění","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"vibration-alert-in","type":"mqtt in","z":"vibration-alert","name":"","topic":"tower/nodes/+/state/vibration","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["vibration-alert-chart","vibration-alert-limit"]]},{"id":"vibration-alert-chart","type":"ui-chart","z":"vibration-alert","name":"","group":"vibration-alert-group","label":"Vibrace (m/s²)","order":1,"chartType":"line","category":"Vibrace (m/s²)","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload.value","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#0d74ce","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":510,"y":80,"wires":[[]]},{"id":"vibration-alert-limit","type":"switch","z":"vibration-alert","name":"nad limitem?","property":"payload.value","propertyType":"msg","rules":[{"t":"gte","v":"2","vt":"num"}],"checkall":"false","repair":false,"outputs":1,"x":440,"y":160,"wires":[["vibration-alert-text"]]},{"id":"vibration-alert-text","type":"template","z":"vibration-alert","name":"co říct","field":"payload","fieldType":"msg","format":"handlebars","syntax":"mustache","template":"Vibrace nad limitem: {{payload.value}} m/s²","output":"str","x":620,"y":160,"wires":[["vibration-alert-notice"]]},{"id":"vibration-alert-notice","type":"ui-notification","z":"vibration-alert","name":"","ui":"tower-dashboard","position":"top right","colorDefault":true,"color":"#000000","displayTime":"5","showCountdown":true,"outputs":1,"allowDismiss":true,"dismissText":"Zavřít","allowConfirm":false,"confirmText":"","showInput":false,"inputType":"text","inputLabel":"","raw":false,"className":"","x":810,"y":160,"wires":[[]]}]
```
