---
slug: iot-indoor-air-quality-monitor-experiment
title: Experiment
description: "Experiment for L105: teams build a CO2, VOC, temperature and humidity monitor, compare readings on a Node-RED dashboard and log them to Google Sheets."
title_meta: "Experiment (L105: Indoor Air Quality Monitor)"
---
import Image from '@theme/IdealImage';

## Experiment 1: Indoor air quality monitor

**Time allocation**: 15 min.

### Experiment Description

We will use the HARDWARIO TOWER kit to build an indoor air quality monitor. It will measure the concentration of carbon dioxide (CO2) and volatile organic compounds (VOC), the temperature and the relative humidity. It will communicate wirelessly with the computer through the Radio Dongle plugged into a USB port. We will display the measured data in the TOWER Playground app, more precisely on the dashboard of the Node-RED environment built into it.

In this experiment, we will learn:

* that warm air rises, and why
* what relative humidity, the dew point and the TH (temperature-humidity) index are
* that the normal outdoor CO2 concentration is 400 ppm, i.e. 0.04%, that it rises in an unventilated room and that higher concentrations reduce our performance
* that CO2 is heavier than air
* that VOCs are volatile organic compounds, that their concentration is measured in ppb and that the acceptable TVOC (total VOC) concentration is 500 ppb (0.00005%)

### Experiment Steps


1. Building the monitoring unit
2. Connecting the unit to TOWER Playground
3. Setting up the monitoring functions and data display
4. Measuring temperature, humidity, CO2 and VOC

**Building the monitoring unit**

<div class="container">
  <div class="row">
    <Image img={require('./stem-clime-xl.avif')} alt="Assembled monitoring unit in a black holder, with the LCD Module showing temperature and humidity readings"/>
  </div>
</div>

**Modules in the setup:**

* Core Module
* Battery Module
* CO2 Module
* LCD Module
* Barometer Tag
* Humidity Tag
* VOC-LP Tag

Assemble the unit following the [video tutorial](https://www.youtube.com/watch?v=jGxjl5v7kqE).

### Connecting the Unit to TOWER Playground

The app has to be installed, and the Radio Dongle and the Core Module need their firmware. Both are done before the lesson, see [Before the lesson](L105-introduction.md#before-the-lesson).

* Plug the **Radio Dongle** into a USB port on the computer
* Open TOWER Playground and wait until the menu says **Gateway online** at the bottom
* Insert the batteries into the unit, if they are not in it yet. The display turns on
* Open **Nodes** and click **Pair a node**
* Hold the right button of the LCD Module until a menu opens on the display. The **Pair** item is selected in it: hold the right button once more to confirm. The display says **pairing** and, once the unit is paired, **paired**.
* Name the unit and open **Dashboard**. Its card shows the measured values, the CO2 concentration about a minute after the start.

**Setting up the monitoring functions and data display**

* Open **Flows**
* In the menu of the editor (top right), choose **Import**, paste this flow and confirm with **Import**:

```json
[{"id":"air","type":"tab","label":"Air quality","disabled":false,"info":"","env":[]},{"id":"air-group","type":"ui-group","name":"Air quality","page":"tower-page","width":"6","height":"1","order":2,"showTitle":true,"className":"","visible":"true","disabled":"false","groupType":"default"},{"id":"air-co2","type":"mqtt in","z":"air","name":"","topic":"tower/nodes/+/state/co2","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":60,"wires":[["air-co2-gauge"]]},{"id":"air-co2-gauge","type":"ui-gauge","z":"air","name":"","group":"air-group","order":1,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"CO₂","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"ppm","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":3000,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":60,"wires":[[]]},{"id":"air-voc","type":"mqtt in","z":"air","name":"","topic":"tower/nodes/+/state/tvoc","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":120,"wires":[["air-voc-gauge"]]},{"id":"air-voc-gauge","type":"ui-gauge","z":"air","name":"","group":"air-group","order":2,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"TVOC","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"ppb","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":1000,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":120,"wires":[[]]},{"id":"air-t","type":"mqtt in","z":"air","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":180,"wires":[["air-t-gauge"]]},{"id":"air-t-gauge","type":"ui-gauge","z":"air","name":"","group":"air-group","order":3,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Temperature","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"°C","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":40,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":180,"wires":[[]]},{"id":"air-h","type":"mqtt in","z":"air","name":"","topic":"tower/nodes/+/state/humidity","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":240,"wires":[["air-h-gauge"]]},{"id":"air-h-gauge","type":"ui-gauge","z":"air","name":"","group":"air-group","order":4,"value":"payload.value","valueType":"msg","width":"3","height":"3","gtype":"gauge-half","gstyle":"rounded","title":"Humidity","alwaysShowTitle":false,"floatingTitlePosition":"top-left","units":"%","icon":"","prefix":"","suffix":"","segments":[{"from":"0","color":"#0d74ce","text":"","textType":"value"}],"min":0,"max":100,"sizeThickness":16,"sizeGap":4,"sizeKeyThickness":8,"styleRounded":true,"styleGlow":false,"className":"","x":490,"y":240,"wires":[[]]}]
```

* Click **Deploy** to apply the changes

<div class="container">
  <div class="row">
    <Image img={require('./air-quality-flow.webp')} alt="The flow Air quality in Node-RED: the topics of CO₂, TVOC, temperature and humidity, each connected to a gauge"/>
  </div>
</div>

* Above the editor, switch to **Dashboard**. You will see gauges with the current temperature, humidity, CO2 and VOC readings.

<div class="container">
  <div class="row">
    <Image img={require('./air-quality-dashboard.webp')} alt="The dashboard with four gauges: CO₂ 912 ppm, TVOC 74 ppb, temperature 24.31 °C and humidity 45.2%"/>
  </div>
</div>

*Note:*
1. *To see new values sooner, breathe on the unit.*
2. *The unit measures the temperature, humidity and VOC every minute and CO2 every 5 minutes.*
3. *The unit sends the data every 15 minutes at the latest.*
4. *If, since the last transmission, the temperature changes by at least 0.5 °C, the relative humidity by at least 2%, CO2 by at least 50 ppm or TVOC by at least 50 ppb, the unit sends the new value right after measuring it.*
5. *The VOC sensor takes the cleanest air of the past hours as zero, so the value says how much worse the air is now.*

### Measuring temperature, humidity, CO2 and VOC

* Compete in teams to see who can warm the sensor to the highest temperature with their breath<br />
*Question for the team with the lowest temperature*<br />
**Why does warm air rise?**

* Compare the measured humidity between the teams<br />
*Question for all teams*<br />
**The measured humidity is relative humidity. Explain the terms relative humidity and dew point.**

* Compare the measured CO2 and VOC concentrations between the teams<br />
*Question for all teams*<br />
**How do you explain the differences in the measured values?**


## Experiment 2: Connecting the air quality monitor to Google Sheets

**Time allocation**: 15 min.

### Experiment Description

Experiment 1 can be followed by connecting the monitor to Google Sheets. The data measured by the indoor air quality monitor will be saved to a spreadsheet, from which we will then create clear charts.

In this experiment, we will learn:

* how to connect Google Sheets to the TOWER Playground app
* how to create clear charts that show how the measured values depend on the class timetable and the number of students in the classroom

### Experiment Steps

* Create a **Google account**
* Create a new Google spreadsheet, for example at [sheets.new](https://sheets.new)
* Rename the current sheet from **Sheet1** to **Data**: the code refers to this name
* You can also type column names into the first row. The data arrives in this order: **CO₂, Temperature, Humidity, TVOC**
* From the **Extensions** menu, select **Apps Script**
* Paste this **script** and save it with **Ctrl + S**

```javascript
function doPost(e) {
  var sheet;
  var rawData = e.parameter.val; // Data arrives in format "CO2;temp;hum;TVOC"
  sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Data");

  var cuttedData = rawData.split(";"); //This cuts arrived data into separated values
  sheet.appendRow([cuttedData[0], cuttedData[1], cuttedData[2], cuttedData[3], new Date()]); //Data arrives in this order: "CO2, Temperature, Humidity, TVOC"
}
```

* **Name the project** after your team
* At the top right, click **Deploy** > **New deployment**
* Next to **Select type**, click the settings icon (**Enable deployment types**) and choose **Web app**
* Under **Execute as**, select **Me**. Under **Who has access**, select the option that lets anyone use the app without signing in. Then click **Deploy**.
* Authorize the project's access to your Google account. If a warning says that the app isn't verified, select **Advanced** and then **Go to `<your project name>` (unsafe)**, and allow the access.
* Copy the **web app URL** that is displayed (**Ctrl + C**); you will need it later. Then close the dialog.
* In TOWER Playground, open **Flows** and import this **flow**:

```json
[{"id":"sheets","type":"tab","label":"Google Sheets","disabled":false,"info":"","env":[]},{"id":"sheets-0","type":"mqtt in","z":"sheets","name":"","topic":"tower/nodes/+/state/co2","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":60,"wires":[["sheets-keep"]]},{"id":"sheets-1","type":"mqtt in","z":"sheets","name":"","topic":"tower/nodes/+/state/temperature/system","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":120,"wires":[["sheets-keep"]]},{"id":"sheets-2","type":"mqtt in","z":"sheets","name":"","topic":"tower/nodes/+/state/humidity","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":180,"wires":[["sheets-keep"]]},{"id":"sheets-3","type":"mqtt in","z":"sheets","name":"","topic":"tower/nodes/+/state/tvoc","qos":"1","datatype":"auto-detect","broker":"tower-broker","nl":false,"rap":true,"rh":0,"inputs":0,"x":180,"y":240,"wires":[["sheets-keep"]]},{"id":"sheets-keep","type":"function","z":"sheets","name":"last values","func":"// Keeps the last value of each quantity.\nflow.set(msg.topic.split(\"/state/\")[1], msg.payload.value);\nreturn msg;","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":470,"y":150,"wires":[["sheets-wait"]]},{"id":"sheets-wait","type":"trigger","z":"sheets","name":"2 s without news","op1":"","op2":"","op1type":"nul","op2type":"payl","duration":"2","extend":true,"overrideDelay":false,"units":"s","reset":"","bytopic":"all","topic":"topic","outputs":1,"x":660,"y":150,"wires":[["sheets-row"]]},{"id":"sheets-row","type":"function","z":"sheets","name":"Data Parser","func":"// One row of the spreadsheet: CO2;temperature;humidity;TVOC. -1: nothing measured yet.\nconst last = (name) => flow.get(name) ?? -1;\nmsg.payload = {\n    val: [last(\"co2\"), last(\"temperature/system\"), last(\"humidity\"), last(\"tvoc\")].join(\";\"),\n};\nmsg.headers = { \"content-type\": \"application/x-www-form-urlencoded\" };\nreturn msg;","outputs":1,"timeout":0,"noerr":0,"initialize":"","finalize":"","libs":[],"x":850,"y":150,"wires":[["sheets-send"]]},{"id":"sheets-send","type":"http request","z":"sheets","name":"","method":"POST","ret":"txt","paytoqs":"ignore","url":"","tls":"","persist":false,"proxy":"","insecureHTTPParser":false,"authType":"","senderr":false,"headers":[],"x":1020,"y":150,"wires":[[]]}]
```

<div class="container">
  <div class="row">
    <Image img={require('./google-sheets-flow.webp')} alt="The imported flow in Node-RED: four sensor topics lead to the block last values, then to Data Parser, which sends them with http request"/>
  </div>
</div>


* In the flow, double-click the **http request** block, paste your web app URL into the **URL** field and click **Done**
* The **last values** block keeps the last value of each quantity. Two seconds after the last message, **Data Parser** makes one row for the spreadsheet out of them.

<div class="container">
  <div class="row">
    <Image img={require('./google-sheets-url.webp')} alt="The settings of the http request block with the method POST and the address of the Google script in the URL field"/>
  </div>
</div>


* Click **Deploy** to apply the changes
* Open your **Google spreadsheet**: the measured values should be written into the individual columns.
* If you see the value **-1** in a column, that sensor has not sent any data yet.
* At the end of the measurement, add the **class timetable and the number of pupils** to the spreadsheet and then present the results to the others.
