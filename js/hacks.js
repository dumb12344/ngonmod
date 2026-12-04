/*tech.tech.push({
		name: "op wave",
		description: "give tech for op wave",
		maxCount: 1,
		count: 0,
		frequency: 1,
		frequencyDefault: 1,
		isSkin: false,
		allowed() {
			return true;
		},
		requires: "",
		effect() {
			m.setField("negative mass")
			b.giveGuns("wave")
			var t=[
			"heuristics",
			"heuristics",
			"heuristics",
			"heuristics",
			"heuristics",
			"heuristics",
			"heuristics",
			"heuristics",
			"heuristics",
			"field coupling",
			"field coupling",
			"field coupling",
			"field coupling",
			"field coupling",
			"field coupling",
			"field coupling",
			"field coupling",
			"field coupling",
			"gauge",
			"gauge",
			"gauge",
			"gauge",
			"gauge",
			"gauge",
			"gauge",
			"gauge",
			"gauge",
			"fragmentation",
			"fragmentation",
			"fragmentation",
			"fragmentation",
			"fragmentation",
			"fragmentation",
			"fragmentation",
			"fragmentation",
			"fragmentation",
			"nuclear transmutation",
			"nuclear transmutation",
			"nuclear transmutation",
			"nuclear transmutation",
			"nuclear transmutation",
			"nuclear transmutation",
			"nuclear transmutation",
			"nuclear transmutation",
			"nuclear transmutation",
			"anti-shear topology",
			"anti-shear topology",
			"anti-shear topology",
			"reaction inhibitor",
			"reaction inhibitor",
			"reaction inhibitor",
			"amplitude",
			"amplitude",
			"amplitude",
			"nitinol",
			"gun turret",
			"Higgs mechanism",
			"Newtons 1st law",
			"mass driver",
			"MACHO",
			"axion",
			"dark star",
			"ablative drones",
			"non-Newtonian armor",
			"piezoelectricity",
			"quantum immortality",
			"perturbation theory",
			"mass production",
			"exciton",
			"paradigm shift",
			"unified field theory",
			"virtual particles",
			"residual dipolar coupling",
			"irradiated nails",
			"1s half-life",
			"frequency",
			"phonon",
			"mechanical resonance",
			"sympathetic resonance",
			"radioactive contamination",
			"ricochet",
			"capacitor bank",
			"tessellation",
			"radiactive equilibrium",
			"inertial mass",
			"propagation",
			"propagation",
			"propagation",
			"propagation",
			"propagation",
			"propagation",
			"propagation",
			"propagation",
			"propagation",
			"isotropic",
			"inductive charging",

			]
			for(var i=0;i<t.length;i++){
				tech.giveTech(t[i])
			}
		},
		remove() {}
})*/
let oldGunCheck = tech.haveGunCheck;
tech.haveGunCheck = (name, needActive = true) => {
  if (name == "grenades") return oldGunCheck("grenades", needActive) || oldGunCheck("grenade blaster", needActive)
  return oldGunCheck(name, needActive)
}

var q = 0;
let healingInterval = null;
tech.regen = false;
tech.tech.splice(1, 0, {
	name: "nuclear energy",
	description: "<strong>Infinite</strong> <strong class='color-f'>energy</strong><br><strong>+1000000%</strong> <strong class='color-d'>damage</strong>",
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
		tech.damage *= this.damage
		//q=m.defense;
		//m.defense=1
	},
	remove() {
		if (this.count) tech.damage /= this.damage
		m.regenEnergy = m.regenEnergyDefault
		//m.defense=q
		tech.isDamageAfterKillNoRegen = false;
	}
})

tech.hydrogen = false

tech.tech.push({
	name: "hydrogen gas",
	description: "<strong>flamethrower</strong> uses <strong class='color-worm'>hydrogen</strong> from the air to create infinite fire",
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
		b.guns[14].ammoPack = Infinity
	    b.guns[14].recordedAmmo = b.guns[i].ammo
		b.guns[14].ammo = Infinity
		simulation.updateGunHUD();
	},
	remove() {
	 	if (tech.hydrogen) {
            tech.hydrogen = false;
            b.guns[14].ammoPack = b.guns[14].defaultAmmoPack;
            if (b.guns[14].recordedAmmo) b.guns[14].ammo = b.guns[14].recordedAmmo
            simulation.updateGunHUD();
        }
        tech.hydrogen = false;
        if (b.guns[14].ammo === Infinity) b.guns[14].ammo = 0
	}
})

tech.tech.push({
	name: "machine gun",
	description: "5x <strong><em>fire rate</em></strong> on <strong class='color-dup' style='letter-spacing: 4px;'>blaster</strong>",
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

tech.tech.splice(10, 0, {
	name: "natural regeneration",
	description: "they have it in <strong>Minecraft</strong>, now they have it in <strong>n-gon</strong><br>Regenerate <strong>5%</strong> of your <strong class='color-h'>health</strong> every second",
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
tech.tech.splice(10, 0, {
	name: "supernatural regeneration",
	description: "Regenerate <strong>50%</strong> of your <strong class='color-h'>health</strong> every second",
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

tech.machineGun = false

b.guns.push({
	name: "blaster", //2
	// description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
	descriptionFunction() {
		// return `fire <strong>3</strong> small balls<br><strong>${this.ammoPack.toFixed(0)}</strong> balls per ${powerUps.orb.ammo()}`
		return `fire <strong class='color-dup' style='letter-spacing: 4px;'>blaster</strong><br><br>doesn't use <strong>ammo</strong>`
	},
	ammo: 0,
	ammoPack: Infinity,
	have: false,
	// num: 5,
	do() { },
	fire() {
		m.fireCDcycle = m.cycle + Math.floor((tech.machineGun ? 3 : 15) * b.fireCDscale);// cool down
		const SPREAD = m.crouch ? 0.08 : 0.13
		var num = 3 + Math.floor(tech.extraSuperBalls * Math.random())
		num = 10;
		num = 1;
		// const speed = m.crouch ? 43 : 36
		const speed = 100;

		let dir = m.angle - SPREAD * (num - 1) / 2;
		for (let i = 0; i < num; i++) {
			b.blaster({
				x: m.pos.x /*+ 30 * Math.cos(dir)*/,
				y: m.pos.y /*+ 30 * Math.sin(dir)*/
			}, m.angle, {
				x: speed * Math.cos(dir),
				y: speed * Math.sin(dir)
			}, 11 * tech.bulletSize/1.5)
			dir += SPREAD;
		}
	}
})

b.blaster = (where, angle, velocity, radius) => {
	let dir = m.angle
	const me = bullet.length;
	bullet[me] = Bodies.polygon(where.x, where.y, 12, radius, b.fireAttributes(dir, false));
	Body.scale(bullet[me], 10, 1)
	Body.rotate(bullet[me], angle)
	Composite.add(engine.world, bullet[me]); //add bullet to world
	Matter.Body.setVelocity(bullet[me], velocity);
	bullet[me].calcDensity = () => 0.0007 + 0.00055 * tech.isSuperHarm + 0.0004 * tech.isBulletTeleport
	Matter.Body.setDensity(bullet[me], bullet[me].calcDensity());
	bullet[me].endCycle = simulation.cycle + Math.floor(90 + 30 * Math.random());
	bullet[me].minDmgSpeed = 0;
	bullet[me].restitution = 0;
	bullet[me].inertia = Infinity;
	bullet[me].frictionAir = 0;
	bullet[me].friction = 0;
	bullet[me].frictionStatic = 0;
	bullet[me].collisionFilter.mask = 0;
	bullet[me].dmg = 6;
	bullet[me].noDraw = true;
	bullet[me].immuneList = []
	bullet[me].do = function () {
		// this.force.y += this.mass * 0.001;
		// if (Matter.Query.collides(this, map).length || Matter.Query.collides(this, body).length) {
  //           this.endCycle = 0; //explode if touching map or blocks
  //       }
		ctx.beginPath();
		ctx.ellipse(this.position.x, this.position.y, 11 * radius, 2 * radius, angle, 0, 2 * Math.PI);
		ctx.fillStyle = "blue";
		ctx.fill();
		ctx.beginPath();
		ctx.ellipse(this.position.x, this.position.y, 10 * radius, 1 * radius, angle, 0, 2 * Math.PI);
		ctx.fillStyle = "white";
		ctx.fill();

		for (i of Matter.Query.collides(this, mob)) {
			if (i.bodyA && i.bodyA.mob && !this.immuneList.includes(i.bodyA.id)) {
				this.immuneList.push(i.bodyA.id);
				i.bodyA.damage(this.dmg * m.dmgScale);
				simulation.drawList.push({
					x: this.position.x,
					y: this.position.y,
					radius: 30,
					color: "rgba(255,25,0,0.6)",
					time: simulation.drawTime
				});
			}
		}
	};
}

b.guns.push({
	name: "grenade blaster", //2
	// description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
	descriptionFunction() {
		return `fire 5 <strong>bouncy</strong> projectiles<br><strong class='color-e'>explodes</strong> on <strong>contact</strong> or after one second<br>doesn't use <strong>ammo</strong>`
	},
	ammo: 0,
	ammoPack: Infinity,
	have: false,
	// num: 5,
	do() { },
	fire() {
		m.fireCDcycle = m.cycle + Math.floor((m.crouch ? 23 : 15) * b.fireCDscale);// cool down
		//m.fireCDcycle /= 5
		var SPREAD = m.crouch ? 0.08 : 0.13
		//SPREAD *= 10
		var num = 3 + Math.floor(tech.extraSuperBalls * Math.random())
		num = 10;
		//const speed = m.crouch ? 43 : 36

		let dir = m.angle - SPREAD * (num - 1) / 2;
		for (let i = 0; i < num; i++) {
			b.grenade({
				x: m.pos.x + 30 * Math.cos(dir),
				y: m.pos.y + 30 * Math.sin(dir)
			},dir,0.93)
			dir += SPREAD;
		}
	}
})

b.guns.push({
	name: "flamethrower", //2
	descriptionFunction() {
		return `<strong class='color-e'>LET THEM BURN</strong><br><strong>${this.ammoPack.toFixed(0)}</strong> flames per ${powerUps.orb.ammo()}`
	},
	ammo: 0,
	ammoPack: 100,
	defaultAmmoPack: 100,
	have: false,
	// num: 5,
	do() { },
	fire() {
		m.fireCDcycle = m.cycle + Math.floor(1 * b.fireCDscale);// cool down
		//m.fireCDcycle /= 5
		var SPREAD = 0.2
		//SPREAD *= 10
		var num = 3 + Math.floor(tech.extraSuperBalls * Math.random())
		num = 10;
		//const speed = m.crouch ? 43 : 36
		let dir = m.angle - SPREAD * (num - 1) / 2;
		for (let i = 0; i < num; i++) {
			// dot product of view vector and velocity
			let viewV = {x: Math.cos(dir), y: Math.sin(dir)}
			b.flame(9.3 + (player.velocity.x * viewV.x + player.velocity.y * viewV.y), dir, {
				x: m.pos.x + 30 * Math.cos(dir),
				y: m.pos.y + 30 * Math.sin(dir)
			})
			dir += SPREAD;
		}
	}
})

b.flame = function (speed = 0, dir = m.angle + Math.PI * 2 * Math.random(), where = {
        x: m.pos.x + 30 * Math.cos(m.angle),
        y: m.pos.y + 30 * Math.sin(m.angle)
    }) {
    const me = bullet.length;
    const THRUST = 0.0018
    const RADIUS = 18
    const SCALE = 1 - 0.12 / tech.bulletsLastLonger
    bullet[me] = Bodies.polygon(where.x, where.y, 3, RADIUS, {
        angle: dir - Math.PI,
        spin: 0.00004 * (0.1 + Math.random()) * (Math.round(Math.random()) ? 1 : -1),
        friction: 0,
        frictionAir: 0.0/*2*/,
        restitution: 0,
		lookFrequency: 14 + Math.floor(8 * Math.random()),
		dmg: 0.3,
		inertia: 100,
        endCycle: simulation.cycle + 30,
        classType: "bullet",
        collisionFilter: {
            category: cat.bullet,
            mask: cat.map | cat.body | cat.mob | cat.mobBullet | cat.mobShield //self collide
        },
        minDmgSpeed: 0,
        lockedOn: null,
		onEnd() { },
		beforeDmg(who) {
            this.endCycle = simulation.cycle
            // if (tech.isHeavyWater) mobs.statusDoT(who, 0.15, 300)
        },
		do() {
			ctx.beginPath();
			ctx.arc(this.position.x, this.position.y, 11 * SCALE, 0, 2 * Math.PI);
			ctx.fillStyle = "rgba(255,155,0,0.5)";
			ctx.fill();
			this.torque += this.inertia * this.spin
        }
	})
	bullet[me].noDraw = true;
    Composite.add(engine.world, bullet[me]); //add bullet to world
    // Matter.Body.setAngularVelocity(bullet[me], 2 * (0.5 - Math.random()))  //doesn't work due to high friction
    Matter.Body.setVelocity(bullet[me], {
        x: speed * Math.cos(dir),
        y: speed * Math.sin(dir)
    });
    Matter.Body.setAngularVelocity(bullet[me], 3000 * bullet[me].spin);

    // Matter.Body.setVelocity(bullet[me], {
    //   x: m.Vx / 2 + speed * Math.cos(dir),
    //   y: m.Vy / 2 + speed * Math.sin(dir)
    // });
}

b.bulletDraw = function() {
    ctx.beginPath();
	for (let i = 0, len = bullet.length; i < len; i++) {
		if (bullet[i].noDraw) continue;
        let vertices = bullet[i].vertices;
        ctx.moveTo(vertices[0].x, vertices[0].y);
        for (let j = 1; j < vertices.length; j += 1) {
            ctx.lineTo(vertices[j].x, vertices[j].y);
        }
        ctx.lineTo(vertices[0].x, vertices[0].y);
    }
    ctx.fillStyle = color.bullet;
    ctx.fill();
}

b.guns.push({
	name: "boost", //2
	// description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
	descriptionFunction() {
		return `apply boost`
	},
	ammo: 0,
	ammoPack: Infinity,
	have: false,
	// num: 5,
	do() { },
	fire() {
		powerUps.boost.effect();
	}
})

b.guns.push({
	name: "aotv", //2
	// description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
	descriptionFunction() {
		return `teleport to mouse cursor`
	},
	ammo: 0,
	ammoPack: Infinity,
	have: false,
	// num: 5,
	do() { },
	fire() {
		//m.fireCDcycle = m.cycle + Math.floor((m.crouch ? 10 : 5) * b.fireCDscale);// cool down
		Matter.Body.setPosition(player, simulation.mouseInGame);
	}
})
//b.guns.splice(3,0,{
b.guns.push({
	name: "hyperion", //2
	// description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
	descriptionFunction() {
		return `hyperion from hypixel skyblock`
	},
	ammo: 0,
	ammoPack: Infinity,
	have: false,
	// num: 5,
	canHeal: true,
	do() { },
	fire() {
		var where=m.pos
		var radius=300
		var color="rgba(255,25,0,0.6)"
		m.fireCDcycle = m.cycle + Math.floor((m.crouch ? 23 : 15) * b.fireCDscale)/3;// cool down
		//m.fireCDcycle*=0.9
		Matter.Body.setVelocity(player, { //keep player frozen
			x: 0,
			y: -55 * player.mass * simulation.g //undo gravity before it is added
		});
		Matter.Body.setPosition(player, {x:player.position.x+1000/3*Math.cos(m.angle),y:player.position.y+1000/3*Math.sin(m.angle)});
		where = {x:where.x+1000/3*Math.cos(m.angle),y:where.y+1000/3*Math.sin(m.angle)}
		/*
		//player.position.x+=100/3*Math.cos(m.angle);
		//player.position.y+=100/3*Math.sin(m.angle);
		//player.force.x=0;
		//player.force.y=0;
		//m.addHealth(0.01)
		/*var d=false;
		if(!d){
			d=true;
			m.defense*=2;
			window.setTimeout(function(){
			m.defense/=2
			d=false
			},1000)
		}*/


		let dist, sub, knock;
		let dmg = radius * 0.019 * 50

		//normal explosions
		//if (tech.isSmartRadius) radius = Math.max(Math.min(radius, Vector.magnitude(Vector.sub(where, player.position)) - 25), 1)
		simulation.drawList.push({ //add dmg to draw queue
			x: where.x,
			y: where.y,
			radius: radius,
			color: color,
			time: simulation.drawTime
		});
		const alertRange = 100 + radius * 2; //alert range
		simulation.drawList.push({ //add alert to draw queue
			x: where.x,
			y: where.y,
			radius: alertRange,
			color: "rgba(100,20,0,0.03)",
			time: simulation.drawTime
		});

		//mob damage and knock back with alert
		let damageScale = 1.5; // reduce dmg for each new target to limit total AOE damage
		for (let i = 0, len = mob.length; i < len; ++i) {
			if (mob[i].alive && !mob[i].isShielded) {
				sub = Vector.sub(where, mob[i].position);
				dist = Vector.magnitude(sub) - mob[i].radius;
				if (dist < radius) {
					if (mob[i].shield) dmg *= 2.5 //balancing explosion dmg to shields
					if (Matter.Query.ray(map, mob[i].position, where).length > 0) dmg *= 0.5 //reduce damage if a wall is in the way
					mob[i].damage(dmg * damageScale * m.dmgScale);
					mob[i].locatePlayer();
					knock = Vector.mult(Vector.normalise(sub), -Math.sqrt(dmg * damageScale) * mob[i].mass * (mob[i].isBoss ? 0.003 : 0.01));
					knock={x:0,y:0}
					if (tech.isStun) {
						mobs.statusStun(mob[i], 30)
					} else if (!mob[i].isInvulnerable) {
						mob[i].force.x += knock.x;
						mob[i].force.y += knock.y;
					}
					radius *= 0.95 //reduced range for each additional explosion target
					damageScale *= 0.87 //reduced damage for each additional explosion target
				} else if (!mob[i].seePlayer.recall && dist < alertRange) {
					mob[i].locatePlayer();
					knock = Vector.mult(Vector.normalise(sub), -Math.sqrt(dmg * damageScale) * mob[i].mass * (mob[i].isBoss ? 0 : 0.006));
					knock={x:0,y:0}
					if (tech.isStun) {
						mobs.statusStun(mob[i], 30)
					} else if (!mob[i].isInvulnerable) {
						mob[i].force.x += knock.x;
						mob[i].force.y += knock.y;
					}
				}
			}
		}
		if(this.canHeal){
			this.canHeal = false;
			m.addHealth(m.maxHealth)
			window.setTimeout(function(){
				b.guns[16].canHeal = true;
			},10000 / (simulation.difficultyMode))
			simulation.drawList.push({ //add dmg to draw queue
				x: where.x,
				y: where.y,
				radius: (radius*1.1),
				color: "rgba(221, 66, 245,0.9)",
				time: simulation.drawTime
			});
		}
	}
})

b.guns.push({
	name: "thanos snap", //2
	// description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
	descriptionFunction() {
		return `kill half of the alive mobs`
	},
	ammo: 0,
	ammoPack: Infinity,
	have: false,
	// num: 5,
	do() { },
	fire() {
		m.fireCDcycle = m.cycle + Math.floor((m.crouch ? 23 : 15) * b.fireCDscale); // cooldown
		let amount = Math.ceil(mob.length / 2);
		let indices = [];
		while (indices.length < amount) {
			let index = Math.floor(Math.random() * mob.length);
			if (!indices.includes(index)) indices.push(index);
		}
		for (let i of indices) mob[i].damage(Infinity, true)
		setTimeout(() => {
			for (let i of indices) mob[i].damage(Infinity, true)
		}, 100);
		setTimeout(() => {
			for (let i of indices) mob[i].damage(Infinity, true)
		}, 200);
	}
})
b.guns.push({
	name: "heal", //2
	// description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
	descriptionFunction() {
		return `heal`
	},
	ammo: 0,
	ammoPack: Infinity,
	have: false,
	// num: 5,
	do() { },
	fire() {
		//m.fireCDcycle = m.cycle + Math.floor((m.crouch ? 23 : 15) * b.fireCDscale)/2;// cool down
		m.addHealth(0.01)
	}
})
b.guns.push({
	name: "op", //2
	// description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
	descriptionFunction() {
		return `teleport to mouse and kill everything around you`
	},
	ammo: 0,
	ammoPack: Infinity,
	have: false,
	// num: 5,
	do() { },
	fire() {
		m.fireCDcycle = m.cycle + Math.floor((m.crouch ? 23 : 15) * b.fireCDscale)/2;// cool down
		setTimeout(() => {
			Matter.Body.setPosition(player, simulation.mouseInGame);
		}, 10);
		simulation.drawList.push({ //add dmg to draw queue
			x: simulation.mouseInGame.x,
			y: simulation.mouseInGame.y,
			radius: 300,
			color: "rgba(255,25,0,0.2)",
			time: simulation.drawTime
		});
		for (let i = 0, len = mob.length; i < len; ++i) {
			if (mob[i].alive) {
				sub = Vector.sub(simulation.mouseInGame, mob[i].position);
				dist = Vector.magnitude(sub) - mob[i].radius;
				if (dist < 300) {
					mob[i].damage(Infinity,true);
				}
			}
		}

	}
})
