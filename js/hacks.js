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
var q=0;
var healingint=null;
var healingint2=null;
tech.tech.splice(1, 0, {
    name: "nuclear energy",
    description: "<strong>+1000000%</strong> passive <strong class='color-f'>energy</strong> generation<br><strong>+1000000%</strong> <strong class='color-d'>damage</strong>",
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
        tech.isDamageAfterKillNoRegen = true;
        tech.regen=true;
        m.regenEnergy = function () {
            if (m.immuneCycle < m.cycle && m.fieldCDcycle < m.cycle) m.energy += ((10000)+1) * m.fieldRegen;
            if (m.energy < 0) m.energy = 0
        }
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
tech.tech.splice(10, 0, {
    name: "natural regeneration",
    description: "they have it in <strong>Minecraft</strong>, now they have it in <strong>n-gon</strong><br>Regenerate <strong>5</strong> <strong class='color-h'>health</strong> every second",
    maxCount: 10,
    count: 0,
    frequency: 1,
    frequencyDefault: 1,
    allowed() {
        return tech.regen==false;
    },
    requires: "not supernatural regeneration",
    effect() {
        tech.regen=true;
        healingint=window.setInterval(function() {
            if(m.energy>=m.maxEnergy){
                m.addHealth(0.05);
            }
        },1000)
    },
    remove() {
        window.clearInterval(healingint);
    }
})
tech.tech.splice(10, 0, {
    name: "supernatural regeneration",
    description: "its op ig<br>Regenerate <strong>50</strong> <strong class='color-h'>health</strong> every second",
    maxCount: 10,
    count: 0,
    frequency: 0.1,
    frequencyDefault: 0.1,
    allowed() {
        return tech.regen==false;
    },
    requires: "not natural regeneration",
    effect() {
        healingint2=window.setInterval(function() {
            if(m.energy>=m.maxEnergy){
                m.addHealth(0.5);
            }
        },1000)
    },
    remove() {
        window.clearInterval(healingint2);
    }
})
b.guns.push({
    name: "blaster", //2
    // description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
    descriptionFunction() {
        return `fire <strong>10</strong> small balls<br><strong>${this.ammoPack.toFixed(0)}</strong> balls per ${powerUps.orb.ammo()}`
    },
    ammo: 0,
    ammoPack: Infinity,
    have: false,
    // num: 5,
    do() { },
    fire() {
        m.fireCDcycle = m.cycle + Math.floor((m.crouch ? 23 : 15) * b.fireCDscale);// cool down
        m.fireCDcycle /= 5
        const SPREAD = m.crouch ? 0.08 : 0.13
        var num = 3 + Math.floor(tech.extraSuperBalls * Math.random())
        num = 10;
        const speed = m.crouch ? 43 : 36
        
        let dir = m.angle - SPREAD * (num - 1) / 2;
        for (let i = 0; i < num; i++) {
            b.blaster({
                x: m.pos.x + 30 * Math.cos(dir),
                y: m.pos.y + 30 * Math.sin(dir)
            }, {
                x: speed * Math.cos(dir),
                y: speed * Math.sin(dir)
            }, 11 * tech.bulletSize/1.5)
            dir += SPREAD;
        }
    }
})
b.guns.push({
            name: "grenade blaster", //2
            // description: `fire <strong>3</strong> balls in a wide arc<br>balls <strong>bounce</strong> with no momentum loss<br><strong>9</strong> balls per ${powerUps.orb.ammo()}`,
            descriptionFunction() {
                return `lob 5 <strong>bouncy</strong> projectile<br><strong class='color-e'>explodes</strong> on <strong>contact</strong> or after one second<br><strong>${this.ammoPack.toFixed(0)}</strong> grenades per ${powerUps.orb.ammo()}`
            },
            ammo: 0,
            ammoPack: Infinity,
            have: false,
            // num: 5,
            do() { },
            foamBall() {


            },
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
        m.fireCDcycle = m.cycle + Math.floor((m.crouch ? 10 : 5) * b.fireCDscale);// cool down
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
        /*Matter.Body.setVelocity(player, { //keep player frozen
            x: 0,
            y: -55 * player.mass * simulation.g //undo gravity before it is added
        });
        Matter.Body.setPosition(player, {x:player.position.x+1000/3*Math.cos(m.angle),y:player.position.y+1000/3*Math.sin(m.angle)});
        */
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
            this.canHeal=false;
            m.addHealth(1)
            window.setTimeout(function(){
                b.guns[16].canHeal=true;
            },10000/(simulation.difficultyMode))
            simulation.drawList.push({ //add dmg to draw queue
                x: m.pos.x,
                y: m.pos.y,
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
        return `kill everything`
    },
    ammo: 0,
    ammoPack: Infinity,
    have: false,
    // num: 5,
    do() { },
    fire() {
        for (let i = 0, len = mob.length; i < len; ++i) mob[i].damage(Infinity, true)
        setTimeout(() => {
            for (let i = 0, len = mob.length; i < len; ++i) mob[i].damage(Infinity, true)
        }, 100);
        setTimeout(() => {
            for (let i = 0, len = mob.length; i < len; ++i) mob[i].damage(Infinity, true)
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
        Matter.Body.setPosition(player, simulation.mouseInGame);
        setTimeout(() => {
        simulation.drawList.push({ //add dmg to draw queue
            x: m.pos.x,
            y: m.pos.y,
            radius: 300,
            color: "rgba(255,25,0,0.2)",
            time: simulation.drawTime
        });
         for (let i = 0, len = mob.length; i < len; ++i) {
        if (mob[i].alive) {
            sub = Vector.sub(m.pos, mob[i].position);
            dist = Vector.magnitude(sub) - mob[i].radius;
            if (dist < 300) {
                mob[i].damage(Infinity,true);
            }
        }
        }
        }, 100);
    }
})
b.blaster=function(where, velocity, radius) {
    let dir = m.angle
    const me = bullet.length;
    bullet[me] = Bodies.polygon(where.x, where.y, 12, radius, b.fireAttributes(dir, false));
    Composite.add(engine.world, bullet[me]); //add bullet to world
    Matter.Body.setVelocity(bullet[me], velocity);
    bullet[me].calcDensity = () => 0.0007 + 0.00055 * tech.isSuperHarm + 0.0004 * tech.isBulletTeleport
    Matter.Body.setDensity(bullet[me], bullet[me].calcDensity());
    bullet[me].endCycle = simulation.cycle + Math.floor(90 + 30 * Math.random());
    bullet[me].minDmgSpeed = 0;
    bullet[me].restitution = 0.05;
    bullet[me].frictionAir = 0;
    bullet[me].friction = 1;
    bullet[me].frictionStatic = 0;
    if (tech.isSuperHarm) {
        bullet[me].collidePlayerDo = function () {
            this.force.y += this.mass * 0.001;
            if (Matter.Query.collides(this, [player]).length) {
                this.endCycle = 0
                m.energy -= m.energy * 0.25
                simulation.drawList.push({ //add dmg to draw queue
                    x: this.position.x,
                    y: this.position.y,
                    radius: radius,
                    color: "#0ad",
                    time: 15
                });
            }
        }
        bullet[me].cycle = 0
        bullet[me].do = function () {
            this.cycle++
            if (this.cycle > 2) this.do = this.collidePlayerDo
            this.force.y += this.mass * 0.001;
        };
    } else if (tech.isBulletTeleport) {
        bullet[me].portFrequency = 25 + Math.floor(10 * Math.random())
        bullet[me].nextPortCycle = simulation.cycle + bullet[me].portFrequency
        bullet[me].do = function () {
            this.force.y += this.mass * 0.001;
            if (this.nextPortCycle < simulation.cycle) { //teleport around if you have tech.isBulletTeleport
                this.nextPortCycle = simulation.cycle + this.portFrequency
                const range = 33 * Math.sqrt(radius) * Math.random()
                Matter.Body.setPosition(this, Vector.add(this.position, Vector.rotate({ x: range, y: 0 }, 2 * Math.PI * Math.random())))
                Matter.Body.setVelocity(this, Vector.rotate(this.velocity, 2 * (Math.random() * Math.random() - 0.25)))
            }
        };
    } else {
        bullet[me].do = function () {
            this.force.y += this.mass * 0.001;
        };
    }
    bullet[me].beforeDmg = function (who) {
        if (tech.oneSuperBall) mobs.statusStun(who, 120) // (2.3) * 2 / 14 ticks (2x damage over 7 seconds)
        if (tech.isFoamBall) {
            for (let i = 0, len = 5 * this.mass; i < len; i++) {
                const radius = 5 + 8 * Math.random()
                const velocity = { x: Math.max(0.5, 2 - radius * 0.1), y: 0 }
                b.foam(this.position, Vector.rotate(velocity, 6.28 * Math.random()), radius)
            }
            this.endCycle = 0
        }
        if (tech.isIncendiary) {
            b.explosion(this.position, this.mass * 280); //makes bullet do explosive damage at end
            this.endCycle = 0
        } else if (tech.isSuperBounce) {
            const cycle = () => {
                Matter.Body.setDensity(bullet[me], bullet[me].calcDensity() * 1.33);//33% more density and damage
                this.endCycle = simulation.cycle + Math.floor(300 + 90 * Math.random()); //reset to full duration of time
                Matter.Body.setVelocity(this, Vector.mult(Vector.normalise(this.velocity), 60)); //reset to high velocity

                let count = 5
                const wait = () => {
                    count--
                    if (count > 0) requestAnimationFrame(wait);
                    simulation.drawList.push({ //add dmg to draw queue
                        x: this.position.x,
                        y: this.position.y,
                        radius: radius,
                        color: 'rgba(255, 0, 0, 0.33)',
                        time: 8
                    });
                }
                requestAnimationFrame(wait);

                simulation.drawList.push({ //add dmg to draw queue
                    x: this.position.x,
                    y: this.position.y,
                    radius: radius,
                    color: 'rgba(255, 0, 0, 0.33)',
                    time: 8
                });
            }
            requestAnimationFrame(cycle);
        }
    };
}