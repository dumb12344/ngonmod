"use strict";
let oldGunCheck = tech.haveGunCheck;
tech.haveGunCheck = (name, needActive = true) => {
  if (name == "grenades") return oldGunCheck("grenades", needActive) || oldGunCheck("grenade blaster", needActive)
  return oldGunCheck(name, needActive)
}

tech.machineGun = false
let healingInterval = null;
tech.regen = false;
tech.hydrogen = false

tech.tech.splice(0, 0, {
	name: "nuclear energy",
	description: "<strong>Infinite</strong> <strong class='energy' data-help='energy'>energy</strong><br><strong>+1000000%</strong> <strong class='color-d' data-help='damage'>damage</strong>",
	maxCount: 1,
	count: 0,
	frequency: 1,
	frequencyDefault: 1,
	allowed() {
		return !tech.isCrouchRegen
	},
	requires: "not inductive charging",
	damage: 10001,
	effect() {
		/*tech.isDamageAfterKillNoRegen = true;
		tech.regen=true;
		m.regenEnergy = function () {
			if (m.immuneCycle < m.cycle && m.fieldCDcycle < m.cycle) m.energy += ((10000)+1) * m.fieldRegen;
			if (m.energy < 0) m.energy = 0
		}*/
		Object.defineProperty(m, "energy", {
			get: () => {return m.maxEnergy},
			set: () => {}
		})
		m.damageDone *= this.damage
		//q=m.defense;
		//m.defense=1
	},
	remove() {
		if (this.count) m.damageDone /= this.damage
		Object.defineProperty(m, "energy", {
		    value: m.maxEnergy,
		    writable: true,
		    enumerable: true,
		    configurable: true
		});
		// m.regenEnergy = m.regenEnergyDefault
		//m.defense=q
		// tech.isDamageAfterKillNoRegen = false;
	}
})

tech.tech.push({
	name: "hydrogen gas",
	descriptionFunction() {
		return "<strong>flamethrower</strong> uses <strong class='color-worm'>hydrogen</strong> from the air<br>to create infinite fire"
	},
	isGunTech: true,
	maxCount: 1,
	count: 0,
	frequency: 1,
	frequencyDefault: 1,
	allowed() {
		return tech.haveGunCheck("flamethrower");
	},
	requires: "flamethrower",
	effect() {
		tech.hydrogen = true;
  		b.guns[14].recordedAmmoPack = b.guns[14].ammoPack
		b.guns[14].ammoPack = Infinity
	    b.guns[14].recordedAmmo = b.guns[14].ammo
		b.guns[14].ammo = Infinity
		simulation.updateGunHUD();
	},
	remove() {
	 	if (tech.hydrogen) {
            tech.hydrogen = false;
            b.guns[14].ammoPack = b.guns[14].recordedAmmoPack || b.guns[14].defaultAmmoPack;
            if (b.guns[14].recordedAmmo) b.guns[14].ammo = b.guns[14].recordedAmmo
            simulation.updateGunHUD();
     		if (this.count) requestAnimationFrame(() => { simulation.updateGunHUD(); });
        }
        tech.hydrogen = false;
        if (b.guns[14].ammo === Infinity) b.guns[14].ammo = 0
	}
})

tech.tech.push({
	name: "machine gun",
	description: "5x <strong><span class='color-fire-rate' data-help='fire-rate'>fire rate</span></strong> on <strong class='color-dup' data-help='blaster' style='letter-spacing: 4px;'>blaster</strong>",
	isGunTech: true,
	maxCount: 1,
	count: 0,
	frequency: 1,
	frequencyDefault: 1,
	allowed() {
		return tech.haveGunCheck("blaster");
	},
	requires: "blaster",
	effect() {
		tech.machineGun = true;
	},
	remove() {
        tech.machineGun = false;
	}
})

tech.tech.splice(26, 0, {
	name: "natural regeneration",
	description: "they have it in <strong>Minecraft</strong>, now they have it in <strong>n-gon</strong><br>Regenerate <strong>5%</strong> of your <strong class='color-h' data-help='health'>health</strong> every second",
	maxCount: 1,
	count: 0,
	frequency: 1,
	frequencyDefault: 1,
	allowed() {
		return tech.regen == false;
	},
	requires: "not supernatural regeneration",
	effect() {
		tech.regen = true;
		healingInterval = window.setInterval(function() {
			if(m.health < m.maxHealth && m.immuneCycle < m.cycle){
				m.addHealth(0.05 * m.maxHealth);
			}
		}, 1000)
	},
	remove() {
		window.clearInterval(healingInterval);
		tech.regen = false;
	}
})

tech.tech.splice(27, 0, {
	name: "supernatural regeneration",
	description: "Regenerate <strong>50%</strong> of your <strong class='color-h' data-help='health'>health</strong> every second",
	maxCount: 1,
	count: 0,
	frequency: 0.1,
	frequencyDefault: 0.1,
	allowed() {
		return tech.regen == false;
	},
	requires: "not natural regeneration",
	effect() {
		tech.regen = true;
		healingInterval = window.setInterval(function() {
			if(m.health < m.maxHealth && m.immuneCycle < m.cycle){
				m.addHealth(0.5 * m.maxHealth);
			}
		}, 1000)
	},
	remove() {
		window.clearInterval(healingInterval);
		tech.regen = false;
	}
})

tech.defaultOrder = tech.tech.slice();
