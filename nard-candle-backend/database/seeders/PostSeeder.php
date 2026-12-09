<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Post;

class PostSeeder extends Seeder
{
    /**
     * Seed curated candle care, botanical wax, and scent layering journal articles.
     */
    public function run(): void
    {
        $posts = [
            [
                'title' => 'The First-Burn Memory Ring: Preventing Candle Tunneling',
                'author' => 'Nard Studio Craft',
                'media' => 'images/candle4.jpg',
                'link' => 'https://thompsonferrier.com/blogs/journal/how-do-you-stop-candles-from-tunneling',
                'short_description' => "Candle wax retains a burn memory. On the very first light, allow the melted wax pool to reach all the way to the glass or ceramic rim—roughly one hour per inch of vessel diameter, or three to four hours for a standard jar.\n\nExtinguishing a flame too early carves a narrow collar around the wick, causing every future lighting to tunnel downward while leaving solid wax wasted along the walls.\n\nTo rescue an already tunneled vessel, trim the wick cleanly and wrap a breathable crown of aluminum foil over the top rim with an open center chimney for an hour so trapped warmth melts the outer collar level again.",
            ],
            [
                'title' => 'Why Trimming Cotton Wicks to 5mm Transforms Your Burn',
                'author' => 'Nard Care Desk',
                'media' => 'images/candle7.jpg',
                'link' => 'https://parkscandles.com/blogs/news/how-to-prevent-candle-tunnelling',
                'short_description' => "Before every lighting—once the wax has cooled completely—trim your cotton wick to roughly 1/4 inch (5 mm) and brush away any loose trimmings from the surface.\n\nAn untrimmed, over-long wick pulls excess melted wax upward faster than it can vaporize cleanly, forming carbon mushroom buds on the tip, flickering soot streaks along vessel walls, and burning unevenly down the core.\n\nSteady draft-free airflow paired with consistent 5 mm trimming keeps the golden flame calm and extends total fragrance hours by up to twenty-five percent.",
            ],
            [
                'title' => 'Beeswax vs. Botanical Soy Wax: Choosing Your Clean-Burn Vessel',
                'author' => 'Nard Atelier Research',
                'media' => 'images/candle2.jpg',
                'link' => 'https://snif.co/blogs/news/soy-candles-vs-beeswax',
                'short_description' => "Both golden beeswax and botanical soy wax outperform petroleum-derived paraffin by burning cooler with minimal to zero visible soot in well-ventilated spaces.\n\nDense beeswax melts at a higher temperature (around 62 to 69 degrees Celsius), yielding the longest burn time of natural waxes alongside a light honeycomb warmth ideal for sculpted pillars.\n\nSoft hydrogenated soy wax melts at a gentler temperature (45 to 60 degrees Celsius) and binds generous botanical fragrance loads, delivering deep room-filling hot throw in hand-poured ceramic and stoneware vessels.",
            ],
            [
                'title' => 'Reading the Fragrance Pyramid: Top, Heart & Base Botanical Notes',
                'author' => 'Nard Perfumery',
                'media' => 'images/candle9.jpg',
                'link' => 'https://siblings.co/blogs/lighter-living/candle-notes-101-top-heart-base',
                'short_description' => "Fine home fragrances unfold in three distinct waves governed by molecular weight rather than smelling static from start to finish.\n\nTop notes such as bergamot zest, crushed eucalyptus, and spearmint sparkle immediately during the opening fifteen to thirty minutes.\n\nHeart notes—damask rose, lavender, cardamom, and warm clove—anchor the room for hours while burning, before rich base notes of sandalwood, atlas cedar, frankincense, and vanilla bean settle gently into the air long after the snuffer extinguishes the flame.",
            ],
        ];

        foreach ($posts as $article) {
            Post::updateOrCreate(
                ['title' => $article['title']],
                $article
            );
        }
    }
}
