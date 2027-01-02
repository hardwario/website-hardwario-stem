---
slug: iot-vibration-monitor-experiment
title: Experiment
description: "Experiment for L106: students build an IoT button, chart its vibration in TOWER Playground and add an alert above a set limit."
title_meta: "Experiment (L106: IoT Vibration Monitor)"
---
import Image from '@theme/IdealImage';

**Time allocation**: 10 min. 

## Detecting shocks with the IoT button

### Experiment Description

We will build an IoT button from the HARDWARIO kit. The device will report when vibration exceeds a set limit, and we will then work with that information.

The button communicates wirelessly with the Radio Dongle plugged into a USB port on the computer. When the limit is exceeded, we will show it in the TOWER Playground application, on the dashboard of its built-in Node-RED.

## Experiment Steps

1. Assembling the button
2. Connecting the button to TOWER Playground
3. Showing a chart of the measured vibration level
4. Setting up an alert when vibration exceeds the limit

### Assembling the Button

**Modules in the setup:**

* Core Module
* Mini Battery Module
* Push Button Module

<div class="container">
  <div class="row">
    <Image img={require('./push-button-canvas.webp')} alt="Push button kit parts: Core Module, Mini Battery Module, button cover, O-rings, and orange enclosure halves"/>
  </div>
</div>

Assemble the unit following the [video tutorial](https://www.youtube.com/watch?v=OCPPKXzCBg0).

### Connecting the Button to TOWER Playground

The app has to be installed, and the Radio Dongle and the Core Module need their firmware. Both are done before the lesson, see [Before the lesson](L106-introduction.md#before-the-lesson).

* Plug the **Radio Dongle** into a USB port on the computer
* Open TOWER Playground and wait until the menu says **Gateway online** at the bottom
* Insert the batteries into the button
* Open **Nodes** and click **Pair a node**
* Hold the button for **5 seconds**, until the LED flashes quickly, then release it. When the LED stays on for 2 seconds, the button is paired.
* Name the button and open **Dashboard**. Shake the button: its card shows the vibration.

#### Showing vibration over time

* Open **Flows**
* In the menu of the editor (top right), choose **Import**, paste this flow and confirm with **Import**:

```json
[{"id":"vibration","type":"tab","label":"Vibration","disabled":false,"info":"","env":[]},{"id":"vibration-group","type":"ui-group","name":"Vibration","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"vibration-in","type":"mqtt in","z":"vibration","name":"","topic":"tower/nodes/+/state/vibration","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["vibration-chart"]]},{"id":"vibration-chart","type":"ui-chart","z":"vibration","name":"","group":"vibration-group","label":"Vibration (m/s²)","order":1,"chartType":"line","category":"Vibration (m/s²)","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload.value","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#0d74ce","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":510,"y":80,"wires":[[]]}]
```

* Click **Deploy** to apply the changes

<div class="container">
  <div class="row">
    <Image img={require('./vibration-flow.webp')} alt="The flow Vibration in Node-RED: the vibration topic connected to a chart"/>
  </div>
</div>

* Above the editor, switch to **Dashboard**. Shake the button a few times and watch the vibration level change over time

<div class="container">
  <div class="row">
    <Image img={require('./vibration-dashboard.webp')} alt="The dashboard with a line chart of the vibration in m/s²"/>
  </div>
</div>

*Note:*  
*1. The button measures the vibration every minute, and also as soon as you move it sharply, at most once every 10 seconds.*  
*2. Within one minute, it sends only a stronger shock than the strongest one so far.*  
*3. To see more points in the chart during the lesson, open the button under **Nodes** and shorten **Measure every** on the **Settings** tab, for example to 10 s. Then press the button, so that it takes the change at once.*

## Alert when the limit is exceeded

We will extend the experiment with an alert that appears when vibration exceeds an adjustable limit. The alert is a notification on our dashboard, and a **switch** block checks the limit.

<div class="container">
  <div class="row">
    <Image img={require('./vibration-alert-flow.webp')} alt="The final flow in Node-RED: the vibration topic leads to the chart and to a switch block, which triggers a notification through a template block"/>
  </div>
</div>
*The final flow, with the vibration chart and the alert for an exceeded limit*

### Procedure

1. In the editor, switch to the **Vibration** tab and add a **switch** block to the flow.
2. Double-click the block to open its settings. In the **Property** field, enter `payload.value`. In the condition, choose **>=** (greater than or equal to), set the value type to **number** and enter your limit, for example 2. Confirm with **Done**.
3. Add a **template** block from the **function** section. In its settings, replace the text in the **Template** field with the message you want to show, for example `Vibration over the limit: {{payload.value}} m/s²`.
4. Add a **notification** block from the **dashboard** section. In its settings, choose **Dashboard** in the **UI** field.
5. Connect the blocks in this order: **mqtt in**, **switch**, **template**, **notification**. Start the flow with the **Deploy** button.
6. Experiment and try to exceed the vibration limit.

<div class="container">
  <div class="row">
    <Image img={require('./vibration-alert-dashboard.webp')} alt="The dashboard with the vibration chart and the notification Vibration over the limit: 4.37 m/s²"/>
  </div>
</div>

#### The final flow:

```json
[{"id":"vibration-alert","type":"tab","label":"Vibration and alert","disabled":false,"info":"","env":[]},{"id":"vibration-alert-group","type":"ui-group","name":"Vibration and alert","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"vibration-alert-in","type":"mqtt in","z":"vibration-alert","name":"","topic":"tower/nodes/+/state/vibration","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["vibration-alert-chart","vibration-alert-limit"]]},{"id":"vibration-alert-chart","type":"ui-chart","z":"vibration-alert","name":"","group":"vibration-alert-group","label":"Vibration (m/s²)","order":1,"chartType":"line","category":"Vibration (m/s²)","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload.value","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#0d74ce","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":510,"y":80,"wires":[[]]},{"id":"vibration-alert-limit","type":"switch","z":"vibration-alert","name":"over the limit?","property":"payload.value","propertyType":"msg","rules":[{"t":"gte","v":"2","vt":"num"}],"checkall":"false","repair":false,"outputs":1,"x":440,"y":160,"wires":[["vibration-alert-text"]]},{"id":"vibration-alert-text","type":"template","z":"vibration-alert","name":"what to say","field":"payload","fieldType":"msg","format":"handlebars","syntax":"mustache","template":"Vibration over the limit: {{payload.value}} m/s²","output":"str","x":620,"y":160,"wires":[["vibration-alert-notice"]]},{"id":"vibration-alert-notice","type":"ui-notification","z":"vibration-alert","name":"","ui":"tower-dashboard","position":"top right","colorDefault":true,"color":"#000000","displayTime":"5","showCountdown":true,"outputs":1,"allowDismiss":true,"dismissText":"Close","allowConfirm":false,"confirmText":"","showInput":false,"inputType":"text","inputLabel":"","raw":false,"className":"","x":810,"y":160,"wires":[[]]}]
```
