import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Mock store for persistent-like feel during running process
let activeJobs = [
  {
    id: "job-101",
    driverName: "CrownDominion",
    steamId: "76561198000000001",
    sourceCity: "London",
    targetCity: "Dover",
    sourceCompany: "LKW",
    targetCompany: "ITCC",
    cargo: "Medical Supplies",
    cargoWeight: 18.5,
    income: 2450,
    fuelConsumed: 78,
    damage: 1.2,
    distance: 120,
    truckModel: "Scania S730 V8",
    completedAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
    status: "delivered"
  },
  {
    id: "job-102",
    driverName: "Blackwood_Ghost",
    steamId: "76561198000000002",
    sourceCity: "Calais",
    targetCity: "Rotterdam",
    sourceCompany: "Posped",
    targetCompany: "EuroGoodies",
    cargo: "Luxury Cars",
    cargoWeight: 12.0,
    income: 4800,
    fuelConsumed: 110,
    damage: 0,
    distance: 240,
    truckModel: "Volvo FH16 750",
    completedAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
    status: "delivered"
  },
  {
    id: "job-103",
    driverName: "TimberJack",
    steamId: "76561198000000003",
    sourceCity: "Szczecin",
    targetCity: "Berlin",
    sourceCompany: "Sania",
    targetCompany: "IKA Bohag",
    cargo: "Log Cabin Planks",
    cargoWeight: 24.0,
    income: 1950,
    fuelConsumed: 62,
    damage: 4.5,
    distance: 150,
    truckModel: "MAN TGX",
    completedAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
    status: "delivered"
  }
];

let drivers: any[] = [
  {
    steamId: "76561198000000001",
    username: "CrownDominion",
    truckersmpId: "129532",
    status: "driving",
    currentCity: "Brussels",
    targetCity: "Düsseldorf",
    truckModel: "Scania S730 V8",
    cargo: "Medical Supplies",
    cargoWeight: 18.5,
    progress: 45,
    speed: 82,
    rpm: 1350,
    fuel: 520,
    damage: 1.2
  },
  {
    steamId: "76561198000000002",
    username: "Blackwood_Ghost",
    status: "idle",
    currentCity: "Rotterdam",
    targetCity: "Calais",
    truckModel: "Volvo FH16 750",
    cargo: "Luxury Cars",
    cargoWeight: 12.0,
    progress: 0,
    speed: 0,
    rpm: 0,
    fuel: 820,
    damage: 0
  },
  {
    steamId: "76561198000000003",
    username: "TimberJack",
    status: "offline",
    currentCity: "Berlin",
    truckModel: "MAN TGX",
    cargo: "N/A",
    cargoWeight: 0,
    progress: 0,
    speed: 0,
    rpm: 0,
    fuel: 480,
    damage: 3.5
  }
];

// Telemetry Operation Engine - handles driver positions and progress globally
setInterval(() => {
  drivers.forEach((driver) => {
    if (driver.status === "driving") {
      // Advance progress
      let nextProgress = (driver.progress ?? 0) + 1.5;
      if (nextProgress >= 100) {
        nextProgress = 100;
        
        const cargo = driver.cargo || "Medical Supplies";
        const src = driver.currentCity || "Brussels";
        const dst = driver.targetCity || "Düsseldorf";
        const wt = driver.cargoWeight || 15.0;
        const driverName = driver.username;
        const income = Math.floor(Math.random() * 2500) + 2000;
        const fuel = Math.floor(Math.random() * 40) + 50;
        const dmg = driver.damage || 0;
        
        // Push a new completed job automatically to the jobs feed!
        activeJobs.unshift({
          id: `job-${Date.now()}`,
          driverName,
          steamId: driver.steamId,
          sourceCity: src,
          targetCity: dst,
          sourceCompany: "LKW",
          targetCompany: "ITCC",
          cargo: cargo,
          cargoWeight: wt,
          income: income,
          fuelConsumed: fuel,
          damage: dmg,
          distance: Math.floor(Math.random() * 150) + 100,
          truckModel: driver.truckModel || "Scania S730 V8",
          completedAt: new Date().toISOString(),
          status: "delivered"
        });

        console.log(`[VTC LOG PLAN] ${driverName} delivered ${cargo} to ${dst}`);

        // Reset rig back to idle at destination city
        driver.status = "idle";
        driver.currentCity = dst;
        driver.targetCity = undefined;
        driver.progress = 0;
        driver.speed = 0;
        driver.rpm = 0;
        driver.cargo = undefined;
        driver.cargoWeight = 0;
      } else {
        driver.progress = Number(nextProgress.toFixed(1));
        
        // Speed fluctuations
        const speedDelta = Math.floor(Math.random() * 7) - 3; // -3 to 3
        let nextSpeed = (driver.speed || 80) + speedDelta;
        if (nextSpeed > 90) nextSpeed = 90;
        if (nextSpeed < 60) nextSpeed = 60;
        driver.speed = nextSpeed;

        driver.rpm = 1100 + Math.floor((nextSpeed / 90) * 850) + (Math.floor(Math.random() * 40) - 20);
        driver.fuel = Math.max(10, Number(((driver.fuel || 500) - 0.2).toFixed(1)));
        
        if (Math.random() > 0.98) {
          driver.damage = Math.min(15, Number(((driver.damage || 0) + 0.1).toFixed(1)));
        }
      }
    }
  });
}, 3000);

let applications = [
  {
    id: "app-201",
    username: "HighwayStar_99",
    discordId: "highwaystar#5462",
    truckersmpUrl: "https://truckersmp.com/user/9948274",
    age: 26,
    hours: 420,
    about: "Love trucking and joining heavy convoys. Active every evening. Looking for a professional team!",
    submittedAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString(),
    status: "pending"
  },
  {
    id: "app-202",
    username: "ETS2_Rookie",
    discordId: "rookie#1111",
    truckersmpUrl: "https://truckersmp.com/user/748392",
    age: 19,
    hours: 85,
    about: "Just started learning the ropes, but I drive very carefully. Ready to log miles!",
    submittedAt: new Date(Date.now() - 36 * 3600 * 1000).toISOString(),
    status: "approved"
  }
];

// App global configuration
let appConfig = {
  discordWebhookUrl: "",
  truckyApiKey: "",
  ytChannel: "@Crowndominionuk",
  discordInvite: "WT2em2QGSE",
  vtcPublicHub: "https://hub.truckyapp.com/vtc/blackwood-logisics",
  vtcApplyHub: "https://hub.truckyapp.com/vtc/blackwood-logisics/apply",
  contactEmail: "crowndominionenterprise@gmail.com"
};

// Discord Integration Helper
const forwardToDiscord = async (embed: any) => {
  if (!appConfig.discordWebhookUrl) return false;
  try {
    const payload = {
      username: "Blackwood Dispatch Bot",
      avatar_url: "https://images.unsplash.com/photo-1516594798201-cad105f53344?q=80&w=200&auto=format&fit=crop",
      embeds: [embed]
    };
    const response = await fetch(appConfig.discordWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return response.ok;
  } catch (err) {
    console.error("Error forwarding to Discord:", err);
    return false;
  }
};

// API Endpoints

// 1. Get Job Logs
app.get("/api/jobs", (req, res) => {
  res.json(activeJobs);
});

// 2. Submit / Sync Job Log manually or via simulation
app.post("/api/jobs", async (req, res) => {
  const { driverName, steamId, sourceCity, targetCity, sourceCompany, targetCompany, cargo, cargoWeight, income, fuelConsumed, damage, distance, truckModel } = req.body;
  
  if (!driverName || !sourceCity || !targetCity || !cargo) {
    return res.status(400).json({ error: "Missing required fields for syncing job log." });
  }

  const newJob = {
    id: `job-${Date.now()}`,
    driverName,
    steamId: steamId || "7656119899" + Math.floor(Math.random() * 1000),
    sourceCity,
    targetCity,
    sourceCompany: sourceCompany || "LKW",
    targetCompany: targetCompany || "EuroGoodies",
    cargo,
    cargoWeight: Number(cargoWeight) || 15,
    income: Number(income) || 2000,
    fuelConsumed: Number(fuelConsumed) || 60,
    damage: Number(damage) || 0,
    distance: Number(distance) || 300,
    truckModel: truckModel || "Scania S730 V8",
    completedAt: new Date().toISOString(),
    status: "delivered" as const
  };

  activeJobs.unshift(newJob);

  // Update Driver status
  const dIdx = drivers.findIndex(d => d.username === driverName);
  if (dIdx !== -1) {
    drivers[dIdx].status = "idle";
    drivers[dIdx].currentCity = targetCity;
  }

  // Trigger Discord Webhook Embed if configured
  await forwardToDiscord({
    title: `🚚 Cargo Delivered - Job Synced!`,
    color: 3066993, // Green
    description: `**${driverName}** has synchronized an ETS2 job delivery via **Trucky VTC Hub API**!`,
    fields: [
      { name: "Cargo", value: `${cargo} (${cargoWeight}t)`, inline: true },
      { name: "Route", value: `${sourceCity} ➜ ${targetCity}`, inline: true },
      { name: "Distance", value: `${distance} km`, inline: true },
      { name: "Revenue", value: `€${income.toLocaleString()}`, inline: true },
      { name: "Fuel & Damage", value: `${fuelConsumed}L / ${damage}% Damage`, inline: true },
      { name: "Rig driven", value: truckModel, inline: true }
    ],
    footer: { text: "Blackwood Logistics | Connected via Trucky Hub API" },
    timestamp: new Date().toISOString()
  });

  res.status(201).json(newJob);
});

// 3. Trucky API External Driver Telemetry Webhook Integrator
// Ref: https://truckyapp.com/kb/vtc-hub-api-and-external-drivers-hub-integration/
app.post("/api/trucky/webhook", async (req, res) => {
  const { event, data } = req.body;
  
  if (!event || !data) {
    return res.status(400).json({ error: "Invalid Trucky Hub API format. Payloads must contain 'event' and 'data'." });
  }

  console.log(`[TRUCKY WEBHOOK] Incoming event: ${event}`);

  let notificationMessage = "";

  if (event === "job.completed" || event === "job.delivered") {
    const jobLog = {
      id: `trucky-${data.jobId || Math.floor(Math.random() * 100000)}`,
      driverName: data.driver?.username || "Unknown Driver",
      steamId: data.driver?.steamId || "WebhookSource",
      sourceCity: data.sourceCity || data.departure || "Unknown City",
      targetCity: data.targetCity || data.destination || "Unknown City",
      sourceCompany: data.sourceCompany || "Posped",
      targetCompany: data.targetCompany || "LKW",
      cargo: data.cargoName || data.cargo || "General Cargo",
      cargoWeight: Number(data.cargoWeight) || 12,
      income: Number(data.income) || 1500,
      fuelConsumed: Number(data.fuelConsumption) || 80,
      damage: Number(data.truckDamage || data.damage) || 0,
      distance: Number(data.distanceDriven || data.distance) || 450,
      truckModel: data.truckName || data.truck || "Scania S730 V8",
      completedAt: new Date().toISOString(),
      status: "delivered" as const
    };

    activeJobs.unshift(jobLog);

    // Update driver
    const driverName = data.driver?.username;
    if (driverName) {
      const idx = drivers.findIndex(d => d.username === driverName);
      const updatedIdleData = {
        status: "idle",
        currentCity: data.targetCity || data.destination || "Calais",
        targetCity: undefined,
        truckModel: data.truckName || "Scania S730 V8",
        progress: 0,
        speed: 0,
        rpm: 0,
        cargo: undefined,
        cargoWeight: 0,
        fuel: 650,
        damage: Number(data.truckDamage || data.damage) || 0
      };

      if (idx !== -1) {
        drivers[idx] = { ...drivers[idx], ...updatedIdleData };
      } else {
        drivers.push({
          steamId: data.driver?.steamId || "WebhookSource",
          username: driverName,
          ...updatedIdleData
        });
      }
    }

    notificationMessage = `🚚 Webhook Job Logged: ${jobLog.driverName} completed delivery of ${jobLog.cargo}`;

    // Discord notification
    await forwardToDiscord({
      title: `⚡ [Trucky API Webhook] Job Synced - Delivered!`,
      color: 15844367, // Gold
      description: `New automated delivery log compiled successfully via VTC External driver telemetry!`,
      fields: [
        { name: "Driver", value: jobLog.driverName, inline: true },
        { name: "Cargo Weight", value: `${jobLog.cargoWeight} tons`, inline: true },
        { name: "Trip Plan", value: `${jobLog.sourceCity} ➜ ${jobLog.targetCity}`, inline: true },
        { name: "Distance Covered", value: `${jobLog.distance} km`, inline: true },
        { name: "Payout Realized", value: `€${jobLog.income.toLocaleString()}`, inline: true },
        { name: "Telemetry Details", value: `Damage: ${jobLog.damage}% | Fuel: ${jobLog.fuelConsumed}L`, inline: false }
      ],
      footer: { text: "Blackwood Logistics Telemetry System" },
      timestamp: new Date().toISOString()
    });

  } else if (event === "job.started") {
    // Driver starts driving
    const drName = data.driver?.username || "VTC Dispatcher";
    const srcCity = data.sourceCity || data.departure || "Loading Yard";
    const dstCity = data.targetCity || data.destination || "Target Depot";
    const cargo = data.cargoName || data.cargo || "Machinery";

    const updatedDrivingData = {
      status: "driving" as const,
      currentCity: srcCity,
      targetCity: dstCity,
      truckModel: data.truckName || "Scania S730 V8",
      cargo: cargo,
      cargoWeight: Number(data.cargoWeight) || 16.5,
      progress: 0,
      speed: 80,
      rpm: 1400,
      fuel: 580,
      damage: 0,
      lastUpdate: new Date().toISOString()
    };

    const idx = drivers.findIndex(d => d.username === drName);
    if (idx !== -1) {
      drivers[idx] = { ...drivers[idx], ...updatedDrivingData };
    } else {
      drivers.push({
        steamId: data.driver?.steamId || "NewSource",
        username: drName,
        ...updatedDrivingData
      });
    }

    notificationMessage = `🏁 Webhook Active: ${drName} set off from ${srcCity} carrying ${cargo}`;

    await forwardToDiscord({
      title: `🏁 [Trucky API Webhook] Driver Dispatched!`,
      color: 3447003, // Blue
      description: `**${drName}** is now on route carrying **${cargo}**!`,
      fields: [
        { name: "Depot Departed", value: srcCity, inline: true },
        { name: "Destination Cargo Depot", value: dstCity, inline: true },
        { name: "Assigned Rig", value: data.truckName || "Scania V8 Premium", inline: true }
      ],
      footer: { text: "Blackwood Logistics | Real-time Operations Tracker" },
      timestamp: new Date().toISOString()
    });
  }

  res.json({ success: true, message: notificationMessage || "Webhook acknowledged successfully." });
});

// 4. Get active drivers positions
app.get("/api/drivers", (req, res) => {
  res.json(drivers);
});

// 5. Get Recruitment Applications
app.get("/api/applications", (req, res) => {
  res.json(applications);
});

// 6. Submit Driver Application (matches VTC apply page)
app.post("/api/applications", async (req, res) => {
  const { username, discordId, truckersmpUrl, age, hours, about } = req.body;

  if (!username || !discordId || !truckersmpUrl) {
    return res.status(400).json({ error: "Missing required fields. Applicant Name, Discord ID, and TruckersMP profile are required." });
  }

  const newApp = {
    id: `app-${Date.now()}`,
    username,
    discordId,
    truckersmpUrl,
    age: Math.max(12, Number(age) || 18),
    hours: Math.max(0, Number(hours) || 12),
    about: about || "Passionate driver ready to pull freight.",
    submittedAt: new Date().toISOString(),
    status: "pending" as const
  };

  applications.push(newApp);

  // Trigger Discord notify
  await forwardToDiscord({
    title: `📝 New Fleet Driver Cadet Applicant!`,
    color: 15105570, // Orange
    description: `A new application has been submitted to the **Blackwood Logistics Hub** recruitment sector.`,
    fields: [
      { name: "Applicant Pilot", value: username, inline: true },
      { name: "Discord Account ID", value: discordId, inline: true },
      { name: "Sim Time Played", value: `${hours} hours`, inline: true },
      { name: "Driver Age", value: `${age} years old`, inline: true },
      { name: "TruckersMP Bio Link", value: `[Profil Link](${truckersmpUrl})`, inline: false },
      { name: "Brief Background", value: about, inline: false }
    ],
    footer: { text: "Recruitment Portal Hub" },
    timestamp: new Date().toISOString()
  });

  res.status(201).json(newApp);
});

// 7. Update Application status (Approve / Reject)
app.post("/api/applications/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (status !== "approved" && status !== "rejected" && status !== "pending") {
    return res.status(400).json({ error: "Invalid status provided." });
  }

  const index = applications.findIndex(app => app.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Application not found." });
  }

  applications[index].status = status;

  // Add application applicant with status approved to drivers list
  if (status === "approved") {
    const applicant = applications[index];
    const exists = drivers.find(d => d.username === applicant.username);
    if (!exists) {
      drivers.push({
        steamId: "7656119899" + Math.floor(Math.random() * 1000),
        username: applicant.username,
        status: "idle",
        currentCity: "Dover",
        truckModel: "Volvo FH16 750"
      });
    }
  }

  res.json(applications[index]);
});

// 8. Retrieve VTC hub Stats
app.get("/api/stats", (req, res) => {
  const totalLogs = activeJobs.length;
  const totalKm = activeJobs.reduce((acc, job) => acc + job.distance, 0);
  const totalTons = activeJobs.reduce((acc, job) => acc + job.cargoWeight, 0);
  const totalIncome = activeJobs.reduce((acc, job) => acc + job.income, 0);
  
  // Average damage
  const avgDamage = totalLogs > 0 
    ? Number((activeJobs.reduce((acc, job) => acc + job.damage, 0) / totalLogs).toFixed(2))
    : 0;

  // Top Cargo
  const cargoCounts: Record<string, number> = {};
  activeJobs.forEach(j => {
    cargoCounts[j.cargo] = (cargoCounts[j.cargo] || 0) + 1;
  });
  const topCargo = Object.entries(cargoCounts).sort((a,b) => b[1] - a[1])[0]?.[0] || "General Freight";

  res.json({
    totalLogs,
    totalKm,
    totalTons,
    totalIncome,
    avgDamage,
    topCargo,
    activeDriversCount: drivers.filter(d => d.status !== "offline").length
  });
});

// 9. Get Web Configurations
app.get("/api/config", (req, res) => {
  res.json({
    discordWebhookUrlSet: !!appConfig.discordWebhookUrl,
    truckyApiKeySet: !!appConfig.truckyApiKey,
    ytChannel: appConfig.ytChannel,
    discordInvite: appConfig.discordInvite,
    vtcPublicHub: appConfig.vtcPublicHub,
    vtcApplyHub: appConfig.vtcApplyHub,
    contactEmail: appConfig.contactEmail
  });
});

// 10. Update Credentials/Webhook securely
app.post("/api/config", (req, res) => {
  const { webhookUrl, truckyKey } = req.body;
  if (webhookUrl !== undefined) appConfig.discordWebhookUrl = webhookUrl;
  if (truckyKey !== undefined) appConfig.truckyApiKey = truckyKey;
  
  res.json({
    success: true,
    discordWebhookUrlSet: !!appConfig.discordWebhookUrl,
    truckyApiKeySet: !!appConfig.truckyApiKey,
  });
});







// Vite middleware integration for full-stack build configuration
if (process.env.NODE_ENV !== "production") {
  const startDevServer = async () => {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  };
  startDevServer();
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

// Listen server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`[Blackwood Hub Server] Live and driving on port ${PORT}`);
});
