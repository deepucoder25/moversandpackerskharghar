<?php

namespace Config;

use CodeIgniter\Config\BaseConfig;

/**
 * Company details. Change them HERE only: the header, footer, pages and search-engine data all use these.
 * An empty value ('') hides the thing it belongs to. After a change run "npm run build" and upload.
 */
class Site extends BaseConfig
{
    public array $comp = [
        'name'        => 'Unicorn Express Packers and Movers',
        // One line about the business, shown under the home page heading, in the footer and in the top strip.
        'tagline'     => 'We move, you settle. Home, office and vehicle shifting from Kharghar, Navi Mumbai.',
        // Small text above the home page heading, such as the main services: 'Design · Build · Support'.
        'eyebrow'     => 'Home shifting · Office relocation · Car and bike transport',
        // The kind of business, for search engines: LocalBusiness, ProfessionalService, Store, Restaurant,
        // MedicalBusiness, EducationalOrganization ... (see schema.org). LocalBusiness fits most.
        'schemaType'  => 'LocalBusiness',
        'phone'       => '+91 7823000219',
        'phoneIntl'   => '+917823000219',
        'mail'        => 'sarita.unicornexpress@gmail.com',
        // A second number, shown beside the first on the contact page and in the footer. Empty hides it.
        'phone2'      => '+91 9209230219',
        // Number with country code, digits only. Empty hides the WhatsApp button.
        'whatsapp'    => '917823000219',
        // The message a WhatsApp chat starts with.
        'whatsappText' => 'Hello, I would like a shifting quote. Moving from: , moving to: , date: ',
        'address'     => 'Shop No. 1, Koparkar Apartment, Plot No. 16, Mumbai - Satara Highway, near Aditya Plant, Sector 10, Kharghar, Panvel, Maharashtra 410210',
        'address1'    => 'Shop No. 1, Koparkar Apartment, Plot No. 16, Mumbai - Satara Highway, near Aditya Plant, Sector 10',
        // Second office, shown in the footer and on the contact page. Empty hides it.
        'address2'    => 'Shop 4, Patel Paradise, CISF Road, Owe Village, Sector 35E, Kharghar, Panvel, Maharashtra 410210',
        'city'        => 'Kharghar',
        'state'       => 'Maharashtra',
        'postalCode'  => '410210',
        'country'     => 'IN',
        'startYear'   => '',
        // Used by search engines. Leave empty if you do not publish prices.
        'priceRange'  => '',
        // Figures shown on the home page. Use only real figures; empty hides them.
        'happyClients' => '',
        'googleRating' => '',
        'googleReviewCount' => '',
        // The main search phrase for the business, used in page titles: 'Interior Designer', 'Dental Clinic' ...
        'homeKeyword' => 'Packers and Movers',
        'locale'      => 'en_IN',

        // Social media links, normally added in the admin panel: ['name' => 'Facebook', 'url' => 'https://...']
        'social' => [],

        // Top menu
        'nav' => [
            ['label' => 'About us', 'href' => '/about-us/'],
            ['label' => 'Services', 'href' => '/services/'],
            ['label' => 'How it works', 'href' => '/how-it-works/'],
            ['label' => 'Reviews', 'href' => '/reviews/'],
            ['label' => 'Blog', 'href' => '/blog/'],
            ['label' => 'Contact', 'href' => '/contact-us/'],
        ],
        // Footer links
        'footerLinks' => [
            ['label' => 'Why choose us', 'href' => '/why-choose-us/'],
            ['label' => 'How it works', 'href' => '/how-it-works/'],
            ['label' => 'Reviews', 'href' => '/reviews/'],
            ['label' => 'Photo gallery', 'href' => '/gallery/'],
            ['label' => 'Video gallery', 'href' => '/video-gallery/'],
            ['label' => 'Blog', 'href' => '/blog/'],
            ['label' => 'FAQs', 'href' => '/faqs/'],
            ['label' => 'Privacy policy', 'href' => '/privacy-policy/'],
            ['label' => 'Terms and conditions', 'href' => '/terms-and-conditions/'],
        ],
        // Shown on /video-gallery/: ['id' => 'the part after v= in a YouTube address', 'title' => '...']
        'youtubeVideos' => [],
        // Pages made from content/pages/<name>.md and shown at /<name>/. Add a file there and its name here.
        'contentPages' => ['why-choose-us', 'how-it-works', 'faqs', 'locations', 'privacy-policy', 'terms-and-conditions'],
    ];
}
