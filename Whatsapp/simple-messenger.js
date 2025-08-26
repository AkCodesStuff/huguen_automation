const { Client, LocalAuth } = require('whatsapp-web.js')
const qrCode = require('qrcode-terminal')
const fs = require('fs')

// Array of numbers to send messages to (add your numbers here)
const numbers = [
    // 918883959000,919805816742,919833308061,917807557756,911772621297,917876992797,919818629161,919882222623,917990229379,919418481443,919873599432,919817172200,919418149808,919805590062,919418450853,919015123289,919805204671,918894331808,919355721900,919857905452,918384959456,918076285457,919459136809,917354003000,918219474920,919619320634,918091226994,919873599432,918580965652,919305191221,919816379797
    // 919418015621,919805802998,918894504007,919816777774,916230269762,918091977377,919218832000,911772658674,919805213446,919418481443,919816075024,918091521000,918219758100,919816751604,917559607777,919816405105,917018576609,919805070696,919619320634,918580965652,919816059910,919805933390
    
    
    917018630158,919818844238,917807388835,916230400859,919805920736,917018905733,919805650435,919805048178,919836622347,917650878789,917807370070   //kufri

]

// Random messages to send
const messages = ["hi", "hello"]

// Function to get random message
function getRandomMessage() {
    return messages[Math.floor(Math.random() * messages.length)]
}

// Function to add delay between messages to avoid spam
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: 'SimpleMessenger'
    }),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
})

client.on('ready', async () => {
    console.log("WhatsApp client is ready!")
    
    // Send messages to all numbers
    for (let i = 0; i < numbers.length; i++) {
        const number = numbers[i]
        const message = getRandomMessage()
        const chatId = `${number}@c.us`
        
        try {
            console.log(`Sending "${message}" to ${number}...`)
            await client.sendMessage(chatId, message)
            console.log(`✅ Message sent successfully to ${number}`)
            
            // Add delay between messages (2-5 seconds)
            const delayTime = Math.floor(Math.random() * 3000) + 2000
            console.log(`Waiting ${delayTime}ms before next message...`)
            await delay(delayTime)
            
        } catch (error) {
            console.error(`❌ Failed to send message to ${number}:`, error.message)
        }
    }
    
    console.log("Finished sending all messages!")
    process.exit(0)
})

client.on('qr', (qr) => {
    console.log("Scan this QR code to login:")
    qrCode.generate(qr, { small: true })
})

client.on('auth_failure', (msg) => {
    console.error("Authentication failed:", msg)
})

client.on('disconnected', (reason) => {
    console.log("Client was disconnected:", reason)
})

// Initialize the client
client.initialize()

console.log("Starting WhatsApp Simple Messenger...")
console.log("Make sure to add phone numbers to the 'numbers' array in the code!") 