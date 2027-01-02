---
slug: iot-temperature-and-humidity-monitor-experiment
title: Experiment
description: "Experiment for L104: students insert a Humidity Tag into the Bridge Module, connect it over USB, read it in TOWER Bridge and chart the values in Node-RED."
title_meta: "Experiment (L104: Thermometer and Hygrometer)"
---
import Image from '@theme/IdealImage';

**Time allocation**: 10 min. 

## Measuring temperature and relative humidity

### Experiment Description

We will use the HARDWARIO TOWER kit to build a temperature and relative humidity sensor. 

The sensor will communicate with the computer through the Bridge Module plugged into a USB port. The temperature and humidity will be measured by the Humidity Tag inserted into the Bridge Module. The TOWER Bridge app reads them from it and sends them as MQTT messages to the TOWER Playground app. There we will display them on the dashboard of the Node-RED environment built into it. 

In this experiment, we will learn:

* how one app sends MQTT messages to another
* how to set up a dashboard in the Node-RED environment

### Experiment Steps

1. Getting to know the Bridge Module and the Humidity Tag, building the sensor
2. Reading the sensor in the TOWER Bridge app
3. Sending the measured values to TOWER Playground
4. Creating a flow and setting up the dashboard

#### Getting to know the Bridge Module and the Humidity Tag, building the sensor

##### Bridge Module

The Bridge Module makes it easy to connect modules and tags from the HARDWARIO TOWER IoT kit to a computer with a USB cable. The micro USB connector carries the communication and also powers the module itself and any peripherals connected to it.

The module is built around the FT260 chip from FTDI, which converts USB HID to I²C/UART. This makes the Bridge Module an ideal tool for connecting I²C/UART peripherals.

##### Humidity Tag

Tag modules in the TOWER kit are designed for I²C peripherals such as sensors, memory chips or RTC circuits. They measure 16 x 16 mm. 

<div class="container">
  <div class="row">
    <Image img={require('./humidity-tag.png')} alt="Pinout of the 16 x 16 mm Tag module: pins 1–5 carry GND, VDD, SCL, SDA, and INT"/>
  </div>
</div>
*Signal wiring on the 5-pin connector*

The **Humidity Tag** uses the high-precision SHT20 digital humidity and temperature sensor, with a measurement accuracy of ±2% for relative humidity (in the range from 20% to 80%) and ±0.3 °C for temperature (in the range 5–60 °C).

##### Modules in the setup:

* Bridge Module
* Humidity Tag
* USB cable

Insert the Humidity Tag into the bottom right corner of the Bridge Module. Then connect the Bridge Module to the computer with the USB cable.

<div class="container">
  <div class="row">
    <Image img={require('./bridge-set.avif')} alt="Bridge Module with the Humidity Tag plugged into its corner and a micro USB cable attached"/>
  </div>
</div>
*The assembly: Bridge Module and Humidity Tag*

#### Reading the Sensor in the TOWER Bridge App

* Open the TOWER Bridge app. It finds the Bridge Module and the Humidity Tag within a few seconds
* The **Dashboard** page shows the temperature and the humidity, each with a chart
* At the top right, set the **Interval** to 5 s

<div class="container">
  <div class="row">
    <Image img={require('./tower-bridge.webp')} alt="The Dashboard of the TOWER Bridge app with charts of temperature and humidity from several connected modules, and the interval at the top right"/>
  </div>
</div>

#### Sending the Measured Values to TOWER Playground

* Open TOWER Playground and wait until the menu says **Gateway online** (see [Before the lesson](L104-introduction.md#before-the-lesson)). Leave both apps running
* In the TOWER Bridge app, open **Settings** and turn on **Enable MQTT** in the **MQTT** section
* In the **Broker address** field, enter `127.0.0.1`, the address of this computer. Leave the **Port** at 1883. No username or password is needed
* The status under the switch says that the app is connected
* In TOWER Playground, open **Messages**. You will see the messages `tower/temperature/0` and `tower/humidity/0` with the measured values. The number at the end is the channel of the Bridge Module that the sensor is on; it can also be 1

##### Setting up the monitoring functions and data display

* In TOWER Playground, open **Flows**
* In the menu of the editor (top right), choose **Import**, paste this flow and confirm with **Import**:

```json
[{"id":"thermo","type":"tab","label":"Room monitor","disabled":false,"info":"","env":[]},{"id":"thermo-charts","type":"ui-group","name":"Charts","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"thermo-gauges","type":"ui-group","name":"Gauges","page":"tower-page","width":"6","height":"1","order":3,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"thermo-t","type":"mqtt in","z":"thermo","name":"","topic":"tower/temperature/+","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":80,"wires":[["thermo-t-chart","thermo-t-gauge"]]},{"id":"thermo-t-chart","type":"ui-chart","z":"thermo","name":"","group":"thermo-charts","label":"Temperature (°C)","order":1,"chartType":"line","category":"Temperature (°C)","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#d97706","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":500,"y":60,"wires":[[]]},{"id":"thermo-t-gauge","type":"ui-gauge","z":"thermo","name":"","group":"thermo-gauges","order":1,"value":"payload","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Temperature","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"°C","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#d97706","text":"","textType":"value"}],"min":0,"max":50,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":500,"y":120,"wires":[[]]},{"id":"thermo-h","type":"mqtt in","z":"thermo","name":"","topic":"tower/humidity/+","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":200,"wires":[["thermo-h-chart","thermo-h-gauge"]]},{"id":"thermo-h-chart","type":"ui-chart","z":"thermo","name":"","group":"thermo-charts","label":"Humidity (%)","order":2,"chartType":"line","category":"Humidity (%)","categoryType":"str","xAxisLabel":"","xAxisProperty":"","xAxisPropertyType":"timestamp","xAxisType":"time","xAxisFormat":"","xAxisFormatType":"auto","xmin":"","xmax":"","yAxisLabel":"","yAxisProperty":"payload","yAxisPropertyType":"msg","ymin":"","ymax":"","bins":10,"action":"append","stackSeries":false,"pointShape":"circle","pointRadius":3,"showLegend":false,"removeOlder":"1","removeOlderUnit":"3600","removeOlderPoints":"","colors":["#0d74ce","#d97706","#16a34a","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d","#57534e"],"textColor":["#666666"],"textColorDefault":true,"gridColor":["#e5e5e5"],"gridColorDefault":true,"width":"6","height":"6","className":"","interpolation":"linear","x":500,"y":180,"wires":[[]]},{"id":"thermo-h-gauge","type":"ui-gauge","z":"thermo","name":"","group":"thermo-gauges","order":2,"value":"payload","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Humidity","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"%","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":100,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":500,"y":240,"wires":[[]]}]
```

* Click **Deploy** to apply the changes

<div class="container">
  <div class="row">
    <Image img={require('./temperature-and-humidity-flow.webp')} alt="The flow Room monitor in Node-RED: the temperature and humidity topics, each connected to a chart and a gauge"/>
  </div>
</div>

* Above the editor, switch to **Dashboard**. You will see two sections, **Charts** and **Gauges**, with charts and gauges of the temperature and humidity

<div class="container">
  <div class="row">
    <Image img={require('./temperature-and-humidity-dashboard.webp')} alt="The dashboard with charts of temperature and humidity on the left and their gauges on the right"/>
  </div>
</div>

### How the Flow Works

* A purple block (**mqtt in**) receives messages with the topic written on it. The plus sign stands for any channel of the Bridge Module.
* The blue blocks (**chart** and **gauge**) show the received number on the dashboard, once over time and once as the current value.

*Note:*  
*When you breathe on the Humidity Tag, you will see the temperature and humidity values change within a few seconds.*
