---
slug: hardwario-tower-iot-kit-experiment
title: Experiment
description: "Experiment for L102: teams build sample TOWER assemblies, then create a Node-RED flow in TOWER Playground that shows their weight sent over MQTT."
title_meta: "Experiment (L102: HARDWARIO TOWER IoT Kit)"
---
import Image from '@theme/IdealImage';

**Time allocation**: 10 min.

## Experiment 1: Building TOWER assemblies

**Time allocation**: 5 min.

### Experiment Description

Several teams of students use the HARDWARIO kit to build sample assemblies. You will find an overview of them in the [store](https://www.hardwario.store/tower).

## Experiment 2: Creating a flow in TOWER Playground

**Time allocation**: 5 min.

### Experiment Description

In the TOWER Playground app, we will create a sample flow that displays the students' weight.

#### Experiment procedure

1. Open TOWER Playground and wait until the menu says **Gateway online** (see [Before the lesson](L102-introduction.md#before-the-lesson))
2. Open **Flows**, add a new tab with the **+** button above the editor and create a new flow on it:

    a. add an **mqtt in** block (double-click it to open it, choose **TOWER Playground** in the **Server** field, enter cesko/city/name/weight in the **Topic** field and confirm with **Done**)

    b. add a **text** block from the dashboard section (double-click it to open it, choose **[My nodes] First steps** in the **Group** field, change the **Label** to weight and confirm with **Done**)
    
    c. connect the two blocks with a wire

    d. click **Deploy**
3. Open **Messages** and click **New message**
4. Send a message with your topic and a payload containing your weight in kg: fill in the **Topic** and **Payload** fields and click **Publish**
5. Return to **Flows** and switch to **Dashboard** above the editor, where you will see your weight

<div class="container">
  <div class="row">
    <Image img={require('./weight-flow.webp')} alt="Editing the mqtt in block in Flows: the server TOWER Playground and the weight topic, with a wire to a dashboard text block"/>
  </div>
</div>

<div class="container">
  <div class="row">
    <Image img={require('./weight-message.webp')} alt="The page Messages in TOWER Playground with the form that publishes a weight, and the published message in the list"/>
  </div>
</div>
