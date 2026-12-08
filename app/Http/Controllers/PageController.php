<?php

namespace App\Http\Controllers;

use App\Models\GalleryPhoto;
use App\Models\Service;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Home', ['services' => Service::publicList()]);
    }

    public function services(): Response
    {
        return Inertia::render('Services', ['services' => Service::publicList()]);
    }

    public function gallery(): Response
    {
        return Inertia::render('Gallery', ['gallery' => GalleryPhoto::publicList()]);
    }

    public function about(): Response
    {
        return Inertia::render('About', ['services' => Service::publicList()]);
    }

    public function contact(): Response
    {
        return Inertia::render('Contact');
    }

    public function book(): Response
    {
        return Inertia::render('Book', ['services' => Service::publicList()]);
    }
}