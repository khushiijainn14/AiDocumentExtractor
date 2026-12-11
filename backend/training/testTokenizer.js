//test file 
const path = require("path");

async function testTokenizer() {

    try {
        const { Tokenizer } = await import("tokenizers");

        const tokenizer = await Tokenizer.fromFile(
            path.join(__dirname, "tokenizer.json")
        );

        const encoding = await tokenizer.encode(
            "The official website is www.abc.com"
        );

        console.log("Tokens:", encoding.getTokens());
        console.log("IDs:", encoding.getIds());
        console.log("Offsets:", encoding.getOffsets());
        console.log("Special tokens:", encoding.getSpecialTokensMask());
        console.log("Attention mask:", encoding.getAttentionMask());

    } catch (error) {
        console.error("Tokenizer error:", error);
    }
}

testTokenizer();
