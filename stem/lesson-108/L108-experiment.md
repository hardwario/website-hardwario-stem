---
slug: iot-pulse-monitor-experiment
title: Experiment
description: "Experiment for L108: students build a pulse counter from the Sensor Set, pair it and chart pulses from an LED or magnetic sensor in TOWER Playground."
title_meta: "Experiment (L108: IoT Pulse Monitor)"
---
import Image from '@theme/IdealImage';

**Time allocation**: 10 min.

## Transmitting the pulse count

### Experiment Description

In this experiment, we will transmit the number of pulses picked up by an **LED** or **magnetic sensor**.

## Experiment Steps

### 1. Assembling the Sensor Set

#### Modules in the setup:

* **Core Module**
* **Mini Battery Module**
* **Sensor Module**

<div class="container">
  <div class="row">
    <Image img={require('./modules-canvas.webp')} loading="eager" alt="Sensor Set parts: Core Module, Mini Battery Module, Sensor Module with terminal block, cover, batteries, O-rings, enclosure"/>
  </div>
</div>

:::tip

 Don’t forget to connect the pulse sensor to the Sensor Module as shown in this picture:

:::

<div class="container">
  <div class="row">
    <Image img={require('./counter.avif')} alt="Sensor Module with the pulse sensor wires connected to the green terminal block pins"/>
  </div>
</div>

### 2. Connecting the Set to TOWER Playground

The app has to be installed, and the Radio Dongle and the Core Module need their firmware. Both are done before the lesson, see [Before the lesson](L108-introduction.md#before-the-lesson).

1. Plug the **Radio Dongle** into a USB port on the computer
2. Open TOWER Playground and wait until the menu says **Gateway online** at the bottom
3. Insert the batteries into the Sensor Set
4. Open **Nodes** and click **Pair a node**
5. Hold the button on the Core Module for **5 seconds**, until the LED flashes quickly, then release it. When the LED stays on for 2 seconds, the set is paired. Name it.

### 3. Setting up the pulse counting

The set has to be told what is connected to its terminals:

1. Open the set under **Nodes** and switch to the **Settings** tab.
2. Under **On terminal A**, choose **Pulses**.
3. Press the button on the Core Module. The set takes the change and starts counting.

---

### 4. Showing the pulse count

1. Open **Flows**.
2. In the menu of the editor (top right), choose **Import**, paste this flow and confirm with **Import**:

```json
[{"id":"pulses","type":"tab","label":"Pulse counter","disabled":false,"info":"","env":[]},{"id":"pulses-group","type":"ui-group","name":"Pulse counter","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"pulses-in","type":"mqtt in","z":"pulses","name":"","topic":"tower/nodes/+/state/count-a","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":100,"wires":[["pulses-text","pulses-chart","pulses-limits"]]},{"id":"pulses-text","type":"ui-text","z":"pulses","name":"","group":"pulses-group","order":1,"width":"6","height":"1","label":"Pulses: ","value":"payload.value","valueType":"msg","format":"{{msg.payload}}","layout":"row-left","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":450,"y":60,"wires":[]},{"id":"pulses-chart","type":"ui-chart","z":"pulses","name":"","group":"pulses-group","label":"Pulses in time","order":2,"chartType":"line","category":"Pulses in time","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload.value","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#0d74ce","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":480,"y":120,"wires":[[]]},{"id":"pulses-limits","type":"switch","z":"pulses","name":"limits","property":"payload.value","propertyType":"msg","rules":[{"t":"gte","v":"70","vt":"num"},{"t":"gte","v":"30","vt":"num"}],"checkall":"false","repair":false,"outputs":2,"x":330,"y":200,"wires":[["pulses-70"],["pulses-30"]]},{"id":"pulses-70","type":"change","z":"pulses","name":"70 pulses","rules":[{"t":"set","p":"payload","pt":"msg","to":"70 pulses counted","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":490,"y":180,"wires":[["pulses-once"]]},{"id":"pulses-30","type":"change","z":"pulses","name":"30 pulses","rules":[{"t":"set","p":"payload","pt":"msg","to":"30 pulses counted","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":490,"y":240,"wires":[["pulses-once"]]},{"id":"pulses-once","type":"rbe","z":"pulses","name":"only once","func":"rbe","gap":"","start":"","inout":"out","septopics":false,"property":"payload","topi":"topic","x":650,"y":210,"wires":[["pulses-notice"]]},{"id":"pulses-notice","type":"ui-notification","z":"pulses","name":"","ui":"tower-dashboard","position":"top right","colorDefault":true,"color":"#000000","displayTime":"5","showCountdown":true,"outputs":1,"allowDismiss":true,"dismissText":"Close","allowConfirm":false,"confirmText":"","showInput":false,"inputType":"text","inputLabel":"","raw":false,"className":"","x":830,"y":210,"wires":[[]]}]
```

3. Click **Deploy** to apply the changes.

<div class="container">
  <div class="row">
    <Image img={require('./pulse-counter-flow.webp')} alt="The flow Pulse counter in Node-RED: the count leads to a text, a chart and a switch block, which shows a notification at 30 and 70 pulses"/>
  </div>
</div>

4. Above the editor, switch to **Dashboard**: the pulse count and its chart appear.

:::info

 The flow also includes an **automatic alert** that appears when the pulse count reaches **30** or **70**.

:::

<div class="container">
  <div class="row">
    <Image img={require('./pulse-counter-dashboard.webp')} alt="The dashboard with the pulse count, 34, its chart and the notification 30 pulses counted"/>
  </div>
</div>

*Note:*  
*1. The set counts all the time and sends the new count every minute.*  
*2. To see the count change sooner during the lesson, shorten **Measure every** on the **Settings** tab, for example to 10 s.*  
*3. On the page of the set, you can also set **Count, terminal A**: to zero before a new measurement, or to the number that the meter shows.*  
*4. If the signal wire of your sensor is on terminal B, set **On terminal B** to **Pulses** instead, and in the **mqtt in** block change the end of the topic to `count-b`.*
