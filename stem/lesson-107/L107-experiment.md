---
slug: iot-light-monitor-experiment
title: Experiment
description: "Experiment for L107: students pair a button and an LED strip controller and make the strip turn blue on a press and red when it is warmer than 25 °C."
title_meta: "Experiment (L107: IoT Light Monitor)"
---
import Image from '@theme/IdealImage';

**Time allocation**: 10 min. 

## Controlling an LED strip with the IoT button

### Experiment Description

In this experiment, we will control an LED strip with a button and by the measured temperature. We will also learn to work with the RGB color model.

### Experiment Steps

1. Assembling the button
2. Assembling the LED strip controller
3. Connecting the button and the controller to TOWER Playground
4. Setting up the LED strip control

### Assembling the Button

**Modules in the setup:**
* Core Module
* Mini Battery Module
* Push Button Module
  
<div class="container">
  <div class="row">
    <Image img={require('./push-button-canvas.webp')} alt="Kit parts laid out: Core Module, Mini Battery Module, button cover, O-rings, and orange enclosure halves"/>
  </div>
</div>

**Assemble the unit following the video tutorial:**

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

### Assembling the LED Strip Controller

**Modules in the setup:**

* Core Module
* Power Module
* LED strip

<div class="container">
  <div class="row">
    <Image img={require('./push-button-canvas.webp')} alt="Kit parts laid out: Core Module, Mini Battery Module, button cover, O-rings, and orange enclosure halves"/>
  </div>
</div>

**Assemble the unit following the video tutorial:**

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

## Connecting the Units to TOWER Playground

The app has to be installed, and the Radio Dongle and both Core Modules need their firmware. Both are done before the lesson, see [Before the lesson](L107-introduction.md#before-the-lesson).

1. Plug the **Radio Dongle** into a USB port on the computer
2. Open TOWER Playground and wait until the menu says **Gateway online** at the bottom
3. Insert the batteries into the button
4. Open **Nodes** and click **Pair a node**
5. Hold the button for **5 seconds**, until the LED flashes quickly, then release it. When the LED stays on for 2 seconds, the button is paired. Name it
6. Plug the LED strip controller's adapter into a power socket and click **Pair a node** again
7. Hold the button on the controller's Core Module for **5 seconds** in the same way and name the controller

:::info

Each card on the **Dashboard** page shows what the unit can do. On the card of the controller, turn on the **LED strip** and try its effects and colors by hand.

:::

### Showing the button's press count and temperature

If you have the flow from the lesson [L103: IoT Push Button](../lesson-103/L103-experiment.md) in the app, skip this part.

1. Open **Flows**
2. In the menu of the editor (top right), choose **Import**, paste this flow and confirm with **Import**:

```json
[{"id":"iot-button","type":"tab","label":"IoT button","disabled":false,"info":"","env":[]},{"id":"iot-button-group","type":"ui-group","name":"IoT button","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"iot-button-event","type":"mqtt in","z":"iot-button","name":"","topic":"tower/nodes/+/event/button","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["iot-button-presses"]]},{"id":"iot-button-presses","type":"ui-text","z":"iot-button","group":"iot-button-group","order":1,"width":"6","height":"1","name":"","label":"Presses","value":"payload.count","valueType":"msg","format":"{{msg.payload}}","layout":"row-spread","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":490,"y":80,"wires":[]},{"id":"iot-button-state","type":"mqtt in","z":"iot-button","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":160,"wires":[["iot-button-temperature"]]},{"id":"iot-button-temperature","type":"ui-text","z":"iot-button","group":"iot-button-group","order":2,"width":"6","height":"1","name":"","label":"Temperature (°C)","value":"payload.value","valueType":"msg","format":"{{msg.payload}}","layout":"row-spread","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":490,"y":160,"wires":[]}]
```

3. Click **Deploy** to apply the changes
4. Above the editor, switch to **Dashboard**. You will see how many times the button was pressed and its temperature

:::info

Note:
1. To see a new temperature sooner, hold the button in your hand or breathe on it.
2. The button reports a press immediately. It measures the temperature every minute and sends it every 15 minutes at the latest.
3. If the temperature changes by 0.5 °C or more since the last report, the button sends it right after measuring it.

:::

### Setting up the LED strip control

1. Open **Flows**
2. Import this **flow**:

```json
[{"id":"led","type":"tab","label":"LED strip","disabled":false,"info":"","env":[]},{"id":"led-button","type":"mqtt in","z":"led","name":"","topic":"tower/nodes/+/event/button","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["led-blue"]]},{"id":"led-blue","type":"change","z":"led","name":"blue","rules":[{"t":"set","p":"payload","pt":"msg","to":"#0000ff","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":620,"y":80,"wires":[["led-each"]]},{"id":"led-temperature","type":"mqtt in","z":"led","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":160,"wires":[["led-limit"]]},{"id":"led-limit","type":"switch","z":"led","name":"over 25 °C?","property":"payload.value","propertyType":"msg","rules":[{"t":"gt","v":"25","vt":"num"}],"checkall":"false","repair":false,"outputs":1,"x":460,"y":160,"wires":[["led-red"]]},{"id":"led-red","type":"change","z":"led","name":"red","rules":[{"t":"set","p":"payload","pt":"msg","to":"#ff0000","tot":"str"}],"action":"","property":"","from":"","to":"","reg":false,"x":620,"y":160,"wires":[["led-each"]]},{"id":"led-each","type":"function","z":"led","name":"every strip","func":"// msg.payload is the color: every LED strip lights up in it.\nconst known = flow.get(\"known\") || {};\nconst set = (addr, what, value) => ({ topic: `tower/nodes/${addr}/set/${what}`, payload: { value } });\nreturn [Object.keys(known).flatMap((addr) => [\n    set(addr, \"strip-effect\", \"solid\"),\n    set(addr, \"strip-color\", msg.payload),\n    set(addr, \"strip\", true),\n])];","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":790,"y":120,"wires":[["led-set"]]},{"id":"led-set","type":"mqtt out","z":"led","name":"light it up","topic":"","qos":"1","retain":"false","respTopic":"","contentType":"","userProps":"","correl":"","expiry":"","broker":"tower-broker","x":950,"y":120,"wires":[]},{"id":"led-known","type":"mqtt in","z":"led","name":"","topic":"tower/nodes/+/state/strip","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":240,"wires":[["led-remember"]]},{"id":"led-remember","type":"function","z":"led","name":"remember the strips","func":"// An empty message says that the node was removed.\nconst known = flow.get(\"known\") || {};\nconst addr = msg.topic.split(\"/\").slice(-3)[0];\nif (typeof msg.payload.value === \"boolean\") known[addr] = true;\nelse delete known[addr];\nflow.set(\"known\", known);","outputs":0,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":480,"y":240,"wires":[]}]
```

3. Click **Deploy** to apply the changes

<div class="container">
  <div class="row">
    <Image img={require('./led-strip-flow.webp')} alt="The flow LED strip in Node-RED: the button leads to the block blue, the temperature over 25 °C to the block red, and both to every strip"/>
  </div>
</div>

4. The flow is now set up so that the LED strip turns red when the temperature rises above 25 °C, and blue when you press the button.
5. If everything works, the color of the LED strip changes according to the set conditions.

### How the Flow Works

* The **blue** and **red** blocks set the color. It is written in the RGB model as `#rrggbb`: two hexadecimal digits for red, two for green and two for blue, each from `00` (off) to `ff` (full). Double-click a block and try a color of your own.
* The **every strip** block sends the color to the controller: it selects the effect that shines in one color, sets the color and turns the strip on. The topics it uses are in the app on the **Messages** page.
* The **remember the strips** block finds out which controllers you have, so the flow works with any kit.
