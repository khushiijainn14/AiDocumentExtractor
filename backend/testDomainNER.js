
const fs = require("fs");
const path = require("path");
const ort = require("onnxruntime-node");

const modelPath = path.join(
    __dirname,
    "models",
    "domain-ner",
    "model.onnx"
);

const tokenizerPath = path.join(
    __dirname,
    "training",
    "tokenizer.json"
);

async function checkModel() {
    console.log("Model exists:", fs.existsSync(modelPath));
    console.log("Tokenizer exists:", fs.existsSync(tokenizerPath));

    if (fs.existsSync(modelPath)) {
        console.log(
            "Model size:",
            fs.statSync(modelPath).size,
            "bytes"
        );
    }

    const session = await ort.InferenceSession.create(modelPath);

    console.log("Input names:", session.inputNames);
    console.log("Output names:", session.outputNames);
}

checkModel().catch(console.error);
