---
slug: iot-push-button-experiment
title: Experiment
description: "Experiment for L103: students pair an IoT button with the Radio Dongle and show its press count and temperature on a dashboard made in Node-RED."
title_meta: "Experiment (L103: IoT Button)"
---
import Image from '@theme/IdealImage';

**Time allocation**: 10 min.

## Sending IoT button presses

### Experiment Description

We will use the HARDWARIO kit to build an IoT button. The button will send information about every press, and we will then work with that information.

The button will communicate wirelessly with the Radio Dongle plugged into a USB port on the computer. We will first see the presses in the TOWER Playground app, and then display their number on our own dashboard, which we make in Node-RED, the visual programming environment built into the app.

### Experiment Steps

1. Assembling the button
2. Connecting the button to TOWER Playground
3. Displaying the press count and the button temperature on our own dashboard

### Assembling the Button

#### Modules in the setup:

* Core Module
* Mini Battery Module
* Push Button Module

<div class="container">
  <div class="row">
    <Image img={require('./push-button-canvas.webp')} alt="Parts of the IoT button: Core Module, Mini Battery Module with batteries, Push Button Module, and 3D-printed case"/>
  </div>
</div>

Assemble the unit following the [video tutorial](https://www.youtube.com/watch?v=OCPPKXzCBg0).

### Connecting the Button to TOWER Playground

The app has to be installed, and the Radio Dongle and the Core Module need their firmware. Both are done before the lesson, see [Before the lesson](L103-introduction.md#before-the-lesson).

* Plug the **Radio Dongle** into a USB port on the computer
* Open TOWER Playground and wait until the menu says **Gateway online** at the bottom
* Insert the batteries into the button
* Open **Nodes** and click **Pair a node**
* Hold the button for **5 seconds**, until the LED flashes quickly, then release it. When the LED stays on for 2 seconds, the button is paired.
* Name the button and open **Dashboard**. Press the button: its card shows the press and the temperature.

### Displaying the Press Count and the Button Temperature

* Open **Flows**
* In the menu of the editor (top right), choose **Import**, paste this flow and confirm with **Import**:

```json
[{"id":"iot-button","type":"tab","label":"IoT button","disabled":false,"info":"","env":[]},{"id":"iot-button-group","type":"ui-group","name":"IoT button","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"iot-button-event","type":"mqtt in","z":"iot-button","name":"","topic":"tower/nodes/+/event/button","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["iot-button-presses"]]},{"id":"iot-button-presses","type":"ui-text","z":"iot-button","group":"iot-button-group","order":1,"width":"6","height":"1","name":"","label":"Presses","value":"payload.count","valueType":"msg","format":"{{msg.payload}}","layout":"row-spread","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":490,"y":80,"wires":[]},{"id":"iot-button-state","type":"mqtt in","z":"iot-button","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":160,"wires":[["iot-button-temperature"]]},{"id":"iot-button-temperature","type":"ui-text","z":"iot-button","group":"iot-button-group","order":2,"width":"6","height":"1","name":"","label":"Temperature (°C)","value":"payload.value","valueType":"msg","format":"{{msg.payload}}","layout":"row-spread","style":false,"font":"","fontSize":16,"color":"#717171","wrapText":false,"className":"","x":490,"y":160,"wires":[]}]
```

* Click **Deploy** to apply the changes

<div class="container">
  <div class="row">
    <Image img={require('./iot-button-flow.webp')} alt="The flow IoT button in Node-RED: two purple blocks with the topics of the button and its temperature, each connected to a blue dashboard block"/>
  </div>
</div>

* Above the editor, switch to **Dashboard**. Press the button a few times and watch the count.

<div class="container">
  <div class="row">
    <Image img={require('./iot-button-dashboard.webp')} alt="The dashboard with the number of presses, 8, and the temperature of the button, 24.06 °C"/>
  </div>
</div>

### How the Flow Works

* A purple block (**mqtt in**) receives messages from the button. The topic written on it says which ones: it ends with `event/button` for a press and with `state/temperature/system` for the temperature. You can see the messages in the app under **Messages**.
* A blue block (**text**) shows one value of the message on the dashboard: `count` is the number of presses since the batteries were inserted, `value` is the temperature.

*Note:*  
*1. The button sends a press immediately.*  
*2. It measures the temperature every minute and sends it when it has changed by at least 0.5 °C, otherwise every 15 minutes.*  
*3. To see a new temperature sooner, hold the button in your hand or breathe on it.*  
