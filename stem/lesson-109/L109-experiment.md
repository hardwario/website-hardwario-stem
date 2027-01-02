---
slug: iot-soil-monitor-experiment
title: Experiment
description: "Experiment for L109: students connect a capacitive soil sensor to the Sensor Set, chart soil moisture and temperature and signal limits with an LED strip."
title_meta: "Experiment (L109: IoT Soil Monitor)"
---
import Image from '@theme/IdealImage';

**Time allocation**: 10 min.

## Experiment Description

From the **Sensor Set** of the HARDWARIO TOWER kit, we will build a soil moisture and temperature sensor. We will show the measured data in a chart in **Node-RED**. At the same time, the connected **LED strip** signals with color when the measured values exceed the set limits.

In this experiment, we will learn:

* how to measure soil moisture with a capacitive sensor
* how moisture changes in different types of soil

<div class="container">
  <div class="row">
    <Image img={require('./stem-soil-sensor.avif')} loading="eager" alt="Soil moisture sensor with a depth scale inserted in a potted flowering plant"/>
  </div>
</div>

## Experiment Steps

1. Assembling the Sensor Set (Core Module, Mini Battery Module, Sensor Module)
2. Connecting the soil sensor to the Sensor Set
3. Pairing the Sensor Set with the Radio Dongle
4. Showing temperature and moisture data in a chart
5. Signaling exceeded limits with the LED strip
6. Extra: switching the relay

### Assembling the Sensor Set

<div class="container">
  <div class="row">
    <Image img={require('./stem-sensor-set-canvas.avif')} alt="Sensor Set parts: Mini Battery Module, Sensor Module, Core Module, cover, batteries, O-rings, and orange enclosure"/>
  </div>
</div>

### Connecting the soil sensor to the Sensor Set

<div class="container">
  <div class="row">
    <Image img={require('./stem-sensor-set-schema.avif')} alt="Soil Sensor probe with a depth scale and a coiled cable ending in three labeled wires"/>
  </div>
</div>

### Pairing the Sensor Set with the Radio Dongle

The app has to be installed, and the Radio Dongle and both Core Modules need their firmware. Both are done before the lesson, see [Before the lesson](L109-introduction.md#before-the-lesson).

* Plug the **Radio Dongle** into a USB port on the computer
* Open TOWER Playground and wait until the menu says **Gateway online** at the bottom
* Insert the batteries into the Sensor Set
* Open **Nodes** and click **Pair a node**
* Hold the button on the Core Module for **5 seconds**, until the LED flashes quickly, then release it. When the LED stays on for 2 seconds, the set is paired. Name it and open **Dashboard**: its card shows the soil moisture and temperature

### Showing temperature and moisture data in a chart

Open **Flows** in TOWER Playground.

In the menu of the editor (top right), choose **Import**, paste this **soil sensor flow** and confirm with **Import**:

```json
[{"id":"soil","type":"tab","label":"Soil monitor","disabled":false,"info":"","env":[]},{"id":"soil-group","type":"ui-group","name":"Soil monitor","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"soil-moisture","type":"mqtt in","z":"soil","name":"","topic":"tower/nodes/+/state/moisture","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["soil-moisture-gauge","soil-limits"]]},{"id":"soil-moisture-gauge","type":"ui-gauge","z":"soil","name":"","group":"soil-group","order":1,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Soil moisture","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"%","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":100,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":440,"y":60,"wires":[[]]},{"id":"soil-temperature","type":"mqtt in","z":"soil","name":"","topic":"tower/nodes/+/state/temperature/soil","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":340,"wires":[["soil-temperature-gauge"]]},{"id":"soil-temperature-gauge","type":"ui-gauge","z":"soil","name":"","group":"soil-group","order":2,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Soil temperature","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"°C","icon":"","prefix":"","suffix":"","segments":[{"from":"-20","color":"#d97706","text":"","textType":"value"}],"min":-20,"max":70,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":340,"wires":[[]]},{"id":"soil-limits","type":"switch","z":"soil","name":"moisture limits","property":"payload.value","propertyType":"msg","rules":[{"t":"lt","v":"30","vt":"num"},{"t":"gt","v":"70","vt":"num"},{"t":"else"}],"checkall":"false","repair":false,"outputs":3,"x":340,"y":180,"wires":[["soil-red","soil-on"],["soil-blue","soil-off"],["soil-green","soil-off"]]},{"id":"soil-red","type":"change","z":"soil","name":"red","rules":[{"t":"set","p":"payload","pt":"msg","to":"#ff0000","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":120,"wires":[["soil-strips"]]},{"id":"soil-blue","type":"change","z":"soil","name":"blue","rules":[{"t":"set","p":"payload","pt":"msg","to":"#0000ff","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":160,"wires":[["soil-strips"]]},{"id":"soil-green","type":"change","z":"soil","name":"green","rules":[{"t":"set","p":"payload","pt":"msg","to":"#00ff00","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":200,"wires":[["soil-strips"]]},{"id":"soil-on","type":"change","z":"soil","name":"relay on","rules":[{"t":"set","p":"payload","pt":"msg","to":"true","tot":"bool"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":240,"wires":[["soil-relays"]]},{"id":"soil-off","type":"change","z":"soil","name":"relay off","rules":[{"t":"set","p":"payload","pt":"msg","to":"false","tot":"bool"}],"action":"","property":"","from":"","to":"","reg":false,"x":520,"y":280,"wires":[["soil-relays"]]},{"id":"soil-strips","type":"function","z":"soil","name":"every strip","func":"// msg.payload is the color: every LED strip lights up in it.\nconst known = flow.get(\"known\") || {};\nconst set = (addr, what, value) => ({ topic: `tower/nodes/${addr}/set/${what}`, payload: { value } });\nreturn [Object.keys(known).flatMap((addr) => [\n    set(addr, \"strip-effect\", \"solid\"),\n    set(addr, \"strip-color\", msg.payload),\n    set(addr, \"strip\", true),\n])];","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":700,"y":160,"wires":[["soil-set"]]},{"id":"soil-relays","type":"function","z":"soil","name":"every relay","func":"// msg.payload is true (on) or false (off): every relay switches.\nconst known = flow.get(\"known\") || {};\nreturn [Object.keys(known).map((addr) => ({\n    topic: `tower/nodes/${addr}/set/power-relay`,\n    payload: { value: msg.payload },\n}))];","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":700,"y":260,"wires":[["soil-set"]]},{"id":"soil-set","type":"mqtt out","z":"soil","name":"set it","topic":"","qos":"1","retain":"false","respTopic":"","contentType":"","userProps":"","correl":"","expiry":"","broker":"tower-broker","x":860,"y":210,"wires":[]},{"id":"soil-known","type":"mqtt in","z":"soil","name":"","topic":"tower/nodes/+/state/strip","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":420,"wires":[["soil-remember"]]},{"id":"soil-remember","type":"function","z":"soil","name":"remember the nodes","func":"// An empty message says that the node was removed.\nconst known = flow.get(\"known\") || {};\nconst addr = msg.topic.split(\"/\").slice(-3)[0];\nif (typeof msg.payload.value === \"boolean\") known[addr] = true;\nelse delete known[addr];\nflow.set(\"known\", known);","outputs":0,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":440,"y":420,"wires":[]}]
```

Click **Deploy**.

Above the editor, switch to **Dashboard**. You will see gauges with the soil temperature and moisture.

<div class="container">
  <div class="row">
    <Image img={require('./soil-dashboard.webp')} alt="The dashboard with gauges of soil moisture, 48.5%, and soil temperature, 21.56 °C"/>
  </div>
</div>

Put the soil sensor into a glass of water and watch the moisture and temperature change.

*Note:*  
*1. The set measures every minute. It sends the moisture when it has changed by at least 2% and the temperature when it has changed by at least 0.5 °C, otherwise every 15 minutes.*  
*2. 0% is the reading in dry soil and 100% in wet soil. Each sensor reads a little differently: on the page of the set, on the **Settings** tab, you can enter what your sensor shows (**Reading in dry soil**, **Reading in wet soil**).*

### Signaling exceeded limits with the LED strip

Connect the **LED strip** to the **Control Set** and plug its adapter into a power socket. In TOWER Playground, open **Nodes**, click **Pair a node** and hold the button on the Core Module of the set for **5 seconds**, as you did with the Sensor Set.

The LED strip changes color with the soil moisture: red when the soil is dry (below 30%), green when the moisture is right, and blue when it is too wet (over 70%).

In **Flows**, you can change the moisture limits (the **moisture limits** block) and the LED strip colors (the **red**, **green** and **blue** blocks).

<div class="container">
  <div class="row">
    <Image img={require('./soil-flow.webp')} alt="The flow Soil monitor in Node-RED: the moisture leads to a gauge and to the block moisture limits, which drives the colors of the LED strip and the relay"/>
  </div>
</div>

### Extra: switching the relay

The imported flow also controls the relay on the Power Module: the relay is on while the soil is dry. In the **moisture limits** block, you can change the value at which it switches on. The relay can then, for example, turn on irrigation automatically when the soil moisture is low.
