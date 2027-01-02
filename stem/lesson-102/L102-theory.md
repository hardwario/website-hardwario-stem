---
slug: hardwario-tower-iot-kit-theory
title: Theory
description: "Theory for L102: the TOWER kit's Plug&Make modules, its communication options from sub-GHz radio to NB-IoT, and the pages of the TOWER Playground app."
title_meta: "Theory (L102: HARDWARIO TOWER IoT Kit)"
---
import Image from '@theme/IdealImage';

**Time allocation**: 10 min.

## About the TOWER kit

**HARDWARIO TOWER** is a kit of electronic modules for Internet of Things (IoT), Industry 4.0 and home automation projects.

### Main advantages of the TOWER kit

* The Plug&Make system: modules fit together without soldering or wiring ([video tutorial](https://www.youtube.com/watch?v=OCPPKXzCBg0))
* A wireless solution with very low power consumption, so installation is easy and units can run on batteries for several years
* An open-source approach that allows integration with other platforms: [GitHub](https://github.com/hardwario)
* Sample firmware ready to use: [GitHub](https://github.com/hardwario/tower)
* A wide range of enclosure models for 3D printing, including a 3D printing service ([store](https://www.hardwario.store/accessories/enclosures))
* Detailed guides and technical support that help customers work with the kit ([documentation](https://docs.hardwario.com/tower/))

### Communication options

* Wireless in the sub-GHz band (868 MHz in Europe and 915 MHz in the USA)
* Wireless over the Sigfox network
* Wireless over LoRaWAN
* Wireless over NB-IoT
* Wireless with IQRF technology
* Wired over RS-485

<div class="container">
  <div class="row">
    <Image img={require('./tower-communication.avif')} alt="Diagram of TOWER kit communication paths: sub-GHz, LoRaWAN, Sigfox, NB-IoT, and Ethernet routes to the cloud and apps"/>
  </div>
</div>

## About the TOWER Playground app

**TOWER Playground** is an app for installing firmware, pairing assemblies and programming the functions of the HARDWARIO TOWER IoT kit. It is available for computers running Windows, Linux and Apple macOS.

In the **TOWER Playground** app, you can:

* connect your box (IoT assembly) to the computer,
* adjust and set up the functions of your assembly,
* install firmware in the assembly (if you are not sure what that is, take a look [here](https://docs.hardwario.com/tower/tower-playground/devices/)),
* or follow what the assembly is doing in clear charts and visualizations.

<div class="container">
  <div class="row">
    <Image img={require('./tower-playground.webp')} alt="The Dashboard of TOWER Playground with cards of several assemblies: a thermostat, a relay with an LED strip, a motion detector and a button"/>
  </div>
</div>

### Pages of the TOWER Playground app

1. On the **Dashboard** page, you will see the activity of your box in clear, colorful charts. Every paired assembly has a card of its own there. Want to follow how the temperature in your classroom fell and rose? No problem. Our [guide](https://docs.hardwario.com/tower/tower-playground/dashboard/) shows how to work with the charts.
2. **Nodes** is the most important of all the pages. Here you pair your assembly with the USB dongle (Radio Dongle), and through it with the computer, give it a name and set it up, and then you are free to create. The app calls every paired assembly a node.
3. In **Rules**, you say in a simple form what should happen by itself, for example that a light turns on when you press a button.
4. **Flows** is the page where you drag and drop blocks to decide how your assembly should behave in different situations, for example when you press a button or the ambient temperature changes. This simple programming runs in the Node-RED environment, which you can learn more about [here](https://docs.hardwario.com/tower/tower-playground/flows/). You can also build a dashboard of your own there.
5. **History** keeps all the measured values and events, compares the assemblies with each other and exports the data for a spreadsheet.
6. On the **Messages** page, you will see every value your assembly records, whether it is a button press, a change of position or a temperature reading. You can also send a message of your own.
7. On the **Devices** page, you install firmware, the program that controls the device, in the Radio Dongle and the Core Module in a few clicks. You can learn more about firmware [here](https://docs.hardwario.com/tower/tower-playground/devices/).
8. **Console** shows what a board connected with a USB cable reports about its work. You will use it mainly when you write your own firmware.
9. On the **Connect** page, you will find how to connect other programs to your assemblies.
10. Finally, there are **Settings** and the **Manual**.

The Bridge Module, which connects modules and tags to the computer with a USB cable, has an app of its own: [TOWER Bridge](https://docs.hardwario.com/tower/tower-bridge/).
