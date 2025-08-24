const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
const htmlToText = require('html-to-text');
const pug = require('pug');

class Email {
    constructor(user, url, message){
        this.from = `Admin <${process.env.EMAIL_FROM}>`;
        this.to = user.email;
        this.firstName = user.name.split(' ')[0];
        this.url = url;
    }

    createNewTransport(){
        if (process.env.NODE_ENV === 'development'){
            return nodemailer.createTransport({
                host: process.env.EMAIL_HOST,
                port: process.env.EMAIL_PORT,
                auth: {
                    user: process.env.EMAIL_USERNAME,
                    pass: process.env.EMAIL_PASSWORD,
                }
            });
        }
        else {
            return nodemailer.createTransport({
                service: 'SendGrid',
                auth: {
                    user: process.env.SENDGRID_USERNAME,
                    pass: process.env.SENDGRID_PASSWORD
                }
            });
        }
    }



    async send(template, subject){

        const html = pug.renderFile(`${__dirname}/../views/emails/${template}.pug`, {
            firstName: this.firstName,
            url: this.url,
            subject: subject
        })

        let mailOptions = {
            from: this.from,
            to: this.to,
            subject: subject,
            html: html,
            text: htmlToText.convert(html, { wordwrap: 130, preserveNewlines: true })
        };

        await this.createNewTransport().sendMail(mailOptions);
    }


    async sendWelcome(){
        await this.send('welcome', 'Welcome to Rally!');
    }

    async sendForgotPassword(){
        await this.send('forgotPassword', 'Rally Password Reset - Valid for 10 minutes');
    }



}


// async function sendEmail (options){

//     await transporter.sendMail(mailOptions);
// }




module.exports = Email;