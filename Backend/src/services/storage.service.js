const ImageKit = require('@imagekit/nodejs')
const config = require('../config/config')

const imagekit = new ImageKit({
   privateKey : config.IMAGEKIT_PRIVATE_KEY   
})

async function uploadFile(buffer){
   const base64File = buffer.toString('base64') 
   const result = await imagekit.files.upload({
    file: base64File,
    fileName: "image.jpg"
   })
   return result
}

module.exports = uploadFile