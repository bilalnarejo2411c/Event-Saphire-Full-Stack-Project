
let multer = require('multer')
let path = require('path')

let storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, 'uploads/')
    },

    filename: (req, file, cb) => {
        let uniqueName = Date.now() + '-' + file.originalname
        cb(null, uniqueName)
    }

})

let fileFilter = (req, file, cb) => {

    let allowedTypes = /jpeg|jpg|png|webp/

    let extName = allowedTypes.test(
        path.extname(file.originalname).toLowerCase()
    )

    let mimeType = allowedTypes.test(file.mimetype)

    if (extName && mimeType) {
        cb(null, true)
    } else {
        cb(new Error('Only JPG, JPEG, PNG and WEBP images are allowed'))
    }

}

let upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
})

exports.uploadSingle = upload.single('image')
