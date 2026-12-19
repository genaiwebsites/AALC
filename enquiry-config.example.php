<?php
// Settings for the contact form.
// 1. In Hostinger, create the mailbox below (Emails section).
// 2. Upload a copy of this file named enquiry-config.php to the folder that CONTAINS public_html,
//    not inside public_html, so that nobody can open it from the web.
// 3. Type the mailbox password into that uploaded copy. Never put it in this example file.
return [
    'server'   => 'ssl://smtp.hostinger.com:465',
    'mailbox'  => 'website@aalc.co.in',
    'password' => '',
    'to'       => 'aalc.adv@gmail.com',
];
