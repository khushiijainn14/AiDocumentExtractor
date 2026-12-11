
const prepareTrainingData = require("./prepareTrainingData");

async function test() {
    try {
        const result = await prepareTrainingData();

        console.log(
            JSON.stringify(result[0], null, 2)
        );

    } catch (error) {
        console.error("Preparation error:", error);
    }
}

test();
