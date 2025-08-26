const { Client, LocalAuth } = require('whatsapp-web.js')
const express = require('express')
const qrCode = require('qrcode-terminal')
const app = express()
app.use(express.json())
const fs = require('fs');
const { text } = require('body-parser')
const content1 = "Greetings There"
const content21 = "Hello, I'm Aakash Bhardwaj who helps hotels like yours go and grow online. aap apne hotel ka ek unique page bna sakte ho. Moreover, OTAs take commission but when it's your own website you get to keep the 100%. And the thing is the lack of a website can be hampering potential bookings and there are various other aspects for the same. "
const callCon = "So if you would like to schedule a call please let me know!"
const content22 = "Hello, I'm Aakash and I've noticed that there are a few problems with the website that you currently have, jisse aapka revenue ho sakta hai ki hamper ho "
function saveData() {
    fs.writeFileSync('textedUsers.json', JSON.stringify(textedUsers, null, 2));
}
function loadData() {
    if (fs.existsSync('textedUsers.json')) {
        const raw = fs.readFileSync('textedUsers.json');
        return JSON.parse(raw);
    }
    return {};
}
let textedUsers = loadData();




const client = new Client({
    authStrategy: new LocalAuth({
        dataPath: 'MessageHis'
    }),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      }
})

client.on('ready', () => {
    console.log("Ready!!");

    client.on('message_create', async (message) => {
        const pattern = /^[a-zA-Z]+\s\d{10,13}\s[01]$/
       
        if (message.to == `${918628801218}@c.us` && message.fromMe && pattern.test(message.body)) {
            const data = message.body;
           
            const processed = data.split(" ")
            const name = processed[0]
            const number = processed[1]
            const type = processed[2]
            const id = `${number}@c.us`
            
            try {
                await client.sendMessage(id, content1)
            } catch (err) {
                console.log("error")
            }
            textedUsers[id] = {
                name: name,
                replied: false,
                replyText: null,
                type:type,
                textId:0,
            }
            saveData()
        }
    })

   

})
client.on('message', message => {
    const number = message.from
     
    if (number.endsWith('@g.us')) return;
    
    if(textedUsers[number] && textedUsers[number].textId<1){
         textedUsers[number].replied = true
         textedUsers[number].replyText = message.body
         textedUsers[number].textId+=1
         setTimeout(() => {
            if(textedUsers[number].type == 1){
                message.reply(content21)
             }else{
                message.reply(content22)
             }
             client.sendMessage(message.from,callCon)
         }, 15000);
         saveData()
         
    }else{
        textedUsers[number].textId+=1
    }

})


app.post('/send', async (req, res) => {
    const { name, number, message } = req.body;
    const id = `${number}@c.us`;

    if (!textedUsers[id]) {
        try {
            await client.sendMessage(id, message);
            res.status(200).json({ success: true })
        } catch (err) {
            res.status(500).json({ success: false, error: err.message })
        }
        textedUsers[id] = {
            replied: false,
            replyText: null,
            textId:0,
        }
        saveData()
    } else {
        res.status(403).json({ success: false, error: "message already sent" })
    }
})
client.on('qr', (qr) => {
    qrCode.generate(qr, { small: true })


})
client.initialize()

app.listen(3000, () => {
    console.log("App listening..........")
})

