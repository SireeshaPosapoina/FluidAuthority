const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const { getFirestore } = require("firebase-admin/firestore");
const { initializeApp } = require("firebase-admin/app");

// Initialize Firebase Admin globally
initializeApp();
const db = getFirestore();

/**
 * Main Trigger: Listen for new documents inside the `waterUsage` collection.
 * 
 * Flow:
 * 1. Analyzes the incoming data string for usage rates.
 * 2. Compares usage against static thresholds (Abnormal limits).
 * 3. Triggers Analytics calculations for Blocks/Floors.
 */
exports.analyzeWaterUsage = onDocumentCreated("waterUsage/{usageId}", async (event) => {
    const usageData = event.data.data();
    if (!usageData) return;

    const { blockId, floorId, roomId, usage } = usageData;
    const usageQuantity = Number(usage);

    // 1. High Usage Detection Rule
    // Threshold example: If single data point is > 500 liters, flag it.
    if (usageQuantity > 500) {
        await db.collection("alerts").add({
            type: "High Usage",
            message: `Abnormal high water consumption (${usageQuantity}L) detected quickly in Room ${roomId}, Floor ${floorId}, Block ${blockId}.`,
            priority: "High",
            status: "Active",
            timestamp: new Date()
        });
    }

    // 2. Leak Detection Logic Engine
    // Pull the last 5 records of this specific room. If continuous non-zero steady low usage, flag leak.
    const recentUsagesRef = await db.collection("waterUsage")
        .where("roomId", "==", roomId)
        .orderBy("date", "desc")
        .limit(5)
        .get();

    if (!recentUsagesRef.empty && recentUsagesRef.size === 5) {
        const lastRecords = recentUsagesRef.docs.map(doc => doc.data().usage);
        
        // Simplified Logic: if previous 5 timestamps exactly reflect steady state logic between 5L and 20L
        const isSteadyLeak = lastRecords.every(val => val > 5 && val < 20);
        
        if (isSteadyLeak) {
            await db.collection("alerts").add({
                type: "Leak",
                message: `Continuous small water usage (Possible pipe leak) detected in Room ${roomId}. Constant unstopped flow recognized.`,
                priority: "Critical",
                status: "Active",
                timestamp: new Date()
            });
        }
    }

    // 3. Efficiency Score Generation & Analytics Update
    // Update the master Block document to increment total usage tracking easily visible on the dashboard.
    // In production, this uses atomic FieldValue.increment() but here we simulate it for structure logic.
    try {
        const blockRef = db.collection("blocks").doc(blockId);
        const blockDoc = await blockRef.get();

        if (blockDoc.exists()) {
             // Let's assume block docs have a standard field for `totalUsage` and `efficiencyScore`
             const currentData = blockDoc.data();
             const newTotal = (currentData.totalUsage || 0) + usageQuantity;
             
             // Base Efficiency algorithm: The higher the flow over theoretical base, the lower efficiency string.
             // Target baseline: Let's assume baseline per usage event is expected to be 100L.
             const efficiencyDrop = usageQuantity > 100 ? ((usageQuantity - 100) * 0.1) : 0;
             let newEfficiency = (currentData.efficiencyScore || 100) - efficiencyDrop;
             if(newEfficiency < 0) newEfficiency = 0; // Cap
             
             await blockRef.update({
                 totalUsage: newTotal,
                 efficiencyScore: Number(newEfficiency.toFixed(2))
             });
        }
    } catch(err) {
        console.error("Aggregation failure on Database", err);
    }
});
