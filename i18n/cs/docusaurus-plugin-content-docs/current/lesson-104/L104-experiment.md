---
slug: iot-temperature-and-humidity-monitor-experiment
title: Experiment
description: "Experiment k lekci L104: studenti zasunou Humidity Tag do modulu Bridge Module, připojí ho přes USB, přečtou v TOWER Bridge a hodnoty zobrazí v Node-RED."
title_meta: "Experiment (L104: IoT teploměr a vlhkoměr)"
---
import Image from '@theme/IdealImage';

**Časová dotace**: 10 min. 

## Měříme teplotu a relativní vlhkost

### Popis experimentu

Ze stavebnice HARDWARIO TOWER si postavíme senzor teploty a relativní vlhkosti. 

Senzor bude s počítačem komunikovat přes Bridge Module připojený do USB portu. Teplotu a vlhkost bude měřit Humidity Tag zasunutý do Bridge Module. Aplikace TOWER Bridge je z něj přečte a pošle jako zprávy MQTT do aplikace TOWER Playground. V ní je zobrazíme na dashboardu vestavěného prostředí Node-RED. 

V rámci experimentu pochopíme:

* jak jedna aplikace posílá zprávy MQTT druhé
* jak se v prostředí Node-RED nastavuje dashboard

### Kroky experimentu

1. Seznámení s moduly Bridge Module a Humidity Tag, postavení senzoru
2. Čtení senzoru v aplikaci TOWER Bridge
3. Odesílání naměřených hodnot do TOWER Playground
4. Vytvoření flow a nastavení dashboardu

#### Seznámení s moduly Bridge Module a Humidity Tag, postavení senzoru

##### Bridge Module

Bridge Module umožňuje jednoduše připojit moduly a tagy IoT stavebnice HARDWARIO TOWER k počítači kabelem USB. Konektor micro USB slouží ke komunikaci a zároveň napájí samotný modul i periferie, které jsou k němu připojené.

Modul je postavený na čipu FT260 od firmy FTDI, který převádí USB HID na I²C/UART. Díky tomu je Bridge Module ideálním nástrojem pro připojení periferií I²C/UART.

##### Humidity Tag

Moduly typu Tag jsou ve stavebnici TOWER určené pro periferie I²C, jako jsou senzory, paměti nebo obvody RTC. Mají rozměry 16 x 16 mm. 

<div class="container">
  <div class="row">
    <Image img={require('./humidity-tag.png')} alt="Zapojení pinů modulu Tag 16 x 16 mm: piny 1–5 nesou GND, VDD, SCL, SDA a INT"/>
  </div>
</div>
*Zapojení signálů na 5pinovém konektoru*

**Humidity Tag** používá velmi přesný digitální senzor vlhkosti a teploty SHT20 s přesností měření ±2 % u relativní vlhkosti (v rozmezí od 20 % do 80 %) a ±0,3 °C u teploty (rozmezí 5–60 °C).

##### Moduly v sestavě:

* Bridge Module
* Humidity Tag
* USB kabel

Humidity Tag zasuňte do pravého dolního rohu Bridge Module. Bridge Module pak kabelem USB připojte k počítači.

<div class="container">
  <div class="row">
    <Image img={require('./bridge-set.avif')} alt="Bridge Module s modulem Humidity Tag zasunutým v rohu a připojeným kabelem micro USB"/>
  </div>
</div>
*Sestava: Bridge Module a Humidity Tag*

#### Čtení senzoru v aplikaci TOWER Bridge

* Otevřete aplikaci TOWER Bridge. Bridge Module a Humidity Tag najde během několika sekund
* Na stránce **Přehled** uvidíte teplotu a vlhkost, každou s grafem
* Vpravo nahoře nastavte **Interval** na 5 s

<div class="container">
  <div class="row">
    <Image img={require('./tower-bridge.webp')} alt="Přehled v aplikaci TOWER Bridge s grafy teploty a vlhkosti z několika připojených modulů, vpravo nahoře interval"/>
  </div>
</div>

#### Odesílání naměřených hodnot do TOWER Playground

* Otevřete TOWER Playground a počkejte, až bude v nabídce **Brána je online** (viz [Před lekcí](L104-introduction.md#before-the-lesson)). Obě aplikace nechte spuštěné
* V aplikaci TOWER Bridge otevřete **Nastavení** a v části **MQTT** zapněte **Zapnout MQTT**
* Do pole **Adresa brokeru** napište `127.0.0.1`, tedy adresu tohoto počítače. **Port** nechte na hodnotě 1883. Jméno ani heslo nejsou potřeba
* Stav pod přepínačem řekne, že je aplikace připojená
* V aplikaci TOWER Playground otevřete **Zprávy**. Uvidíte zprávy `tower/temperature/0` a `tower/humidity/0` s naměřenými hodnotami. Číslo na konci je kanál Bridge Module, na kterém je senzor; může to být i 1

##### Nastavení funkcí monitoringu a zobrazení dat

* V aplikaci TOWER Playground otevřete **Flows**
* V nabídce editoru (vpravo nahoře) zvolte **Import**, vložte tento flow a potvrďte tlačítkem **Import**:

```json
[{"id":"thermo","type":"tab","label":"Monitor místnosti","disabled":false,"info":"","env":[]},{"id":"thermo-charts","type":"ui-group","name":"Grafy","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"thermo-gauges","type":"ui-group","name":"Budíky","page":"tower-page","width":"6","height":"1","order":3,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"thermo-t","type":"mqtt in","z":"thermo","name":"","topic":"tower/temperature/+","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["thermo-t-chart","thermo-t-gauge"]]},{"id":"thermo-t-chart","type":"ui-chart","z":"thermo","name":"","group":"thermo-charts","label":"Teplota (°C)","order":1,"chartType":"line","category":"Teplota (°C)","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#d97706","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":500,"y":60,"wires":[[]]},{"id":"thermo-t-gauge","type":"ui-gauge","z":"thermo","name":"","group":"thermo-gauges","order":1,"value":"payload","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Teplota","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"°C","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#d97706","text":"","textType":"value"}],"min":0,"max":50,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":500,"y":120,"wires":[[]]},{"id":"thermo-h","type":"mqtt in","z":"thermo","name":"","topic":"tower/humidity/+","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":200,"wires":[["thermo-h-chart","thermo-h-gauge"]]},{"id":"thermo-h-chart","type":"ui-chart","z":"thermo","name":"","group":"thermo-charts","label":"Vlhkost (%)","order":2,"chartType":"line","category":"Vlhkost (%)","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#0d74ce","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":500,"y":180,"wires":[[]]},{"id":"thermo-h-gauge","type":"ui-gauge","z":"thermo","name":"","group":"thermo-gauges","order":2,"value":"payload","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Vlhkost","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"%","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":100,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":500,"y":240,"wires":[[]]}]
```

* Změny potvrďte tlačítkem **Deploy**

<div class="container">
  <div class="row">
    <Image img={require('./temperature-and-humidity-flow.webp')} alt="Flow Monitor místnosti v Node-RED: topicy teploty a vlhkosti, každý spojený s grafem a budíkem"/>
  </div>
</div>

* Nad editorem se přepněte na **Dashboard**. Uvidíte dvě sekce, **Grafy** a **Budíky**, s grafy a budíky teploty a vlhkosti

<div class="container">
  <div class="row">
    <Image img={require('./temperature-and-humidity-dashboard.webp')} alt="Dashboard s grafy teploty a vlhkosti vlevo a jejich budíky vpravo"/>
  </div>
</div>

### Jak flow funguje

* Fialový blok (**mqtt in**) přijímá zprávy s topicem, který je na něm napsaný. Znak plus zastupuje libovolný kanál Bridge Module.
* Modré bloky (**chart** a **gauge**) ukazují přijaté číslo na dashboardu, jednou v čase a jednou jako aktuální hodnotu.

*Pozn.:*  
*Když na Humidity Tag dýchnete, uvidíte, jak se hodnoty teploty a vlhkosti během několika sekund změní.*
