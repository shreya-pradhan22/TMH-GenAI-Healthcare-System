const express = require("express");
const axios = require("axios");
const Chat = require("../models/Chat");
const Patient = require("../models/Patient");

const router = express.Router();

/* ===========================
   GET CHAT HISTORY
=========================== */
router.get("/history", async (req, res) => {
  try {
    console.log("✅ History API called");

    const history = await Chat.find().sort({ createdAt: 1, _id: 1 });

    console.log("Total chats:", history.length);
    console.log(history);

    res.json(history);

  } catch (err) {
    console.error("History Error:", err);

    res.status(500).json({
      error: "Unable to load chat history",
    });
  }
});

/* ===========================
   CHAT
=========================== */
router.post("/chat", async (req, res) => {
  const { message, patientId } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({
      error: "Message is required",
    });
  }

  try {

    // Save user message
    await Chat.create({
    patientId,
    role: "user",
    message,
});

    // Get patient
  let patient = await Patient.findById(patientId);

    /* ===========================
       STEP 1 : First Message
    =========================== */

    if (patient.consultationStep === 1) {

      if (!patient.chiefComplaint) {

        patient.chiefComplaint = message;
        patient.status = "Awaiting Patient Details";
        patient.stage = "Patient Registration";

        await patient.save();

        const firstReply = `Hello! I am AI Doctor, your virtual healthcare assistant.

I'm sorry to hear that you're not feeling well.

Before we continue, I'd like to record your basic details.

Please provide:

• Full Name
• Age
• Gender

Once I have these details, I'll continue your consultation.`;

        await Chat.create({
          patientId,
          role: "ai",
          message: firstReply,
        });

        return res.json({
          message: firstReply,
        });
      }

      // Extract patient details
      const nameMatch = message.match(/(?:my name is|i am|name[: ]+)([a-zA-Z ]+)/i);
      if (nameMatch) {
        patient.name = nameMatch[1].trim();
      }

      const ageMatch = message.match(/(\d+)/);
      if (ageMatch) {
        patient.age = ageMatch[1];
      }

      const genderMatch = message.match(/male|female/i);
      if (genderMatch) {
        patient.gender = genderMatch[0];
      }

      patient.consultationStep = 2;
      patient.status = "Consultation Ongoing";
      patient.stage = "Initial Consultation";
      patient.diagnosis = "Under Evaluation";

      await patient.save();
    }

    /* ===========================
       Conversation History
    =========================== */

    const history = await Chat.find().sort({ createdAt: 1 });

    const conversation = history
      .map(chat => `${chat.role.toUpperCase()}: ${chat.message}`)
      .join("\n");

    /* ===========================
       LLM
    =========================== */

    const apiResponse = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3.2",
        prompt: `
You are AI Doctor working at Tata Memorial Hospital.

Patient Information

Name: ${patient.name}
Age: ${patient.age}
Gender: ${patient.gender}

Chief Complaint:
${patient.chiefComplaint}

Conversation History:

${conversation}

Latest Patient Message:

${message}

Rules:

You are an AI Doctor at Tata Memorial Hospital.

Your goal is to complete the consultation in a maximum of 7 follow-up questions.

Consultation flow:

Question 1 → Chief Complaint
Question 2 → Duration of Symptoms
Question 3 → Severity (Pain Scale 1–10)
Question 4 → Associated Symptoms
Question 5 → Past Medical History
Question 6 → Current Medications
Question 7 → Allergies

Important Rules:

- Ask ONLY ONE question at a time.
- Never ask the same question twice.
- Never display a checklist.
- Never repeat the patient's previous answers.
- Keep the conversation short and natural.

If all 7 topics have already been answered, DO NOT ask another question.

Immediately generate:

1. Patient Summary
2. Possible Diagnosis
3. Recommended Tests
4. Treatment Plan
5. Home Care
6. Diet Advice
7. Warning Signs
8. Follow-up Advice

Never continue the consultation after generating the final report.

Doctor:
`,
        stream: false,
      },
      {
        timeout: 300000,
      }
    );

    const aiMessage = apiResponse.data.response;

    await Chat.create({
      patientId,
      role: "ai",
      message: aiMessage,
    });

    return res.json({
      message: aiMessage,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Chat generation failed",
    });
  }
});

module.exports = router;