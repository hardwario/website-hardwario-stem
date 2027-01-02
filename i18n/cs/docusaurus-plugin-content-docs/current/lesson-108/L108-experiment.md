---
slug: iot-pulse-monitor-experiment
title: Experiment
description: "Experiment k lekci L108: studenti sestaví čítač impulzů ze Sady Sensor, spárují ho a impulzy z LED nebo magnetického senzoru zobrazí v grafu."
title_meta: "Experiment (L108: IoT čítač impulzů)"
---
import Image from '@theme/IdealImage';


**Časová dotace**: 10 min.

## Přenášíme počet impulzů

### Popis experimentu

V experimentu budeme přenášet počet impulzů, které snímá **LED** nebo **magnetický senzor**.


## Kroky experimentu

### 1. Postavení sady Sensor

#### Moduly v sestavě:
- **Core Module**
- **Mini Battery Module**
- **Sensor Module**

<div class="container">
  <div class="row">
    <Image img={require('./modules-canvas.webp')} loading="eager" alt="Díly senzorové sestavy: Core Module, Mini Battery Module, Sensor Module se svorkovnicí, kryt, baterie, O-kroužky, krabička"/>
  </div>
</div>

:::tip

 K modulu Sensor Module nezapomeňte připojit snímač impulzů podle tohoto obrázku:

:::

<div class="container">
  <div class="row">
    <Image img={require('./counter.avif')} alt="Sensor Module s vodiči snímače impulzů připojenými do zelené svorkovnice"/>
  </div>
</div>

### 2. Připojení sady k aplikaci TOWER Playground

Aplikace musí být nainstalovaná a Radio Dongle i Core Module potřebují svůj firmware. Obojí se dělá před lekcí, viz [Před lekcí](L108-introduction.md#before-the-lesson).

1. Zasuňte **Radio Dongle** do USB portu počítače
2. Otevřete TOWER Playground a počkejte, až bude v nabídce dole **Brána je online**
3. Vložte do sady Sensor baterie
4. Otevřete **Uzly** a klikněte na **Spárovat uzel**
5. Držte tlačítko na Core Module **5 sekund**, dokud LED nezačne rychle blikat, a pak ho pusťte. Když LED 2 sekundy svítí, je sada spárovaná. Pojmenujte ji.

### 3. Nastavení počítání impulzů

Sadě je potřeba říct, co je připojené k jejím svorkám:

1. Na stránce **Uzly** otevřete sadu a přepněte se na záložku **Nastavení**.
2. V položce **Na svorce A** vyberte **Impulzy**.
3. Stiskněte tlačítko na Core Module. Sada změnu přijme a začne počítat.

---

### 4. Zobrazení počtu impulzů

1. Otevřete **Flows**.
2. V nabídce editoru (vpravo nahoře) zvolte **Import**, vložte tento flow a potvrďte tlačítkem **Import**:

```json
[{"id":"pulses","type":"tab","label":"Čítač impulzů","disabled":false,"info":"","env":[]},{"id":"pulses-group","type":"ui-group","name":"Čítač impulzů","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"pulses-in","type":"mqtt in","z":"pulses","name":"","topic":"tower/nodes/+/state/count-a","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":100,"wires":[["pulses-text","pulses-chart","pulses-limits"]]},{"id":"pulses-text","type":"ui-text","z":"pulses","name":"","group":"pulses-group","order":1,"width":"6","height":"1","label":"Počet impulzů: ","value":"payload.value","valueType":"msg","format":"{{msg.payload}}","layout":"row-left","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":450,"y":60,"wires":[]},{"id":"pulses-chart","type":"ui-chart","z":"pulses","name":"","group":"pulses-group","label":"Impulzy v čase","order":2,"chartType":"line","category":"Impulzy v čase","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload.value","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#0d74ce","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":480,"y":120,"wires":[[]]},{"id":"pulses-limits","type":"switch","z":"pulses","name":"limity","property":"payload.value","propertyType":"msg","rules":[{"t":"gte","v":"70","vt":"num"},{"t":"gte","v":"30","vt":"num"}],"checkall":"false","repair":false,"outputs":2,"x":330,"y":200,"wires":[["pulses-70"],["pulses-30"]]},{"id":"pulses-70","type":"change","z":"pulses","name":"70 impulzů","rules":[{"t":"set","p":"payload","pt":"msg","to":"Napočítáno 70 impulzů","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":490,"y":180,"wires":[["pulses-once"]]},{"id":"pulses-30","type":"change","z":"pulses","name":"30 impulzů","rules":[{"t":"set","p":"payload","pt":"msg","to":"Napočítáno 30 impulzů","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":490,"y":240,"wires":[["pulses-once"]]},{"id":"pulses-once","type":"rbe","z":"pulses","name":"jen jednou","func":"rbe","gap":"","start":"","inout":"out","septopics":false,"property":"payload","topi":"topic","x":650,"y":210,"wires":[["pulses-notice"]]},{"id":"pulses-notice","type":"ui-notification","z":"pulses","name":"","ui":"tower-dashboard","position":"top right","colorDefault":true,"color":"#000000","displayTime":"5","showCountdown":true,"outputs":1,"allowDismiss":true,"dismissText":"Zavřít","allowConfirm":false,"confirmText":"","showInput":false,"inputType":"text","inputLabel":"","raw":false,"className":"","x":830,"y":210,"wires":[[]]}]
```

3. Změny potvrďte tlačítkem **Deploy**.

<div class="container">
  <div class="row">
    <Image img={require('./pulse-counter-flow.webp')} alt="Flow Čítač impulzů v Node-RED: počet vede do textu, grafu a bloku switch, který při 30 a 70 impulzech zobrazí upozornění"/>
  </div>
</div>

4. Nad editorem se přepněte na **Dashboard**: zobrazí se počet impulzů a jeho graf.

:::info

 Flow obsahuje také **automatické upozornění**, které se zobrazí, když počet impulzů dosáhne **30** nebo **70**.

:::

<div class="container">
  <div class="row">
    <Image img={require('./pulse-counter-dashboard.webp')} alt="Dashboard s počtem impulzů, 34, jeho grafem a upozorněním Napočítáno 30 impulzů"/>
  </div>
</div>

*Pozn.:*  
*1. Sada počítá neustále a nový počet odesílá každou minutu.*  
*2. Chcete-li během lekce vidět změny dřív, zkraťte na záložce **Nastavení** položku **Měřit každých**, například na 10 s.*  
*3. Na stránce sady můžete nastavit i **Počet, svorka A**: na nulu před novým měřením, nebo na číslo, které ukazuje měřidlo.*  
*4. Pokud je signálový vodič vašeho snímače na svorce B, nastavte na **Impulzy** položku **Na svorce B** a v bloku **mqtt in** změňte konec topicu na `count-b`.*
