<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kawaii Love</title>
    <style>
        body {
            margin: 0;
            height: 100vh;
            background: #fff0f5; /* Soft Lavender Blush */
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
            font-family: 'Comic Sans MS', 'Chalkboard SE', cursive;
        }

        .kawaii-container {
            text-align: center;
            position: relative;
            background: rgba(255, 255, 255, 0.6);
            padding: 40px;
            border-radius: 40px;
            border: 4px dashed #ffb6c1;
            z-index: 5;
        }

        /* Character Styling */
        .characters {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-bottom: 20px;
        }

        .char {
            width: 120px;
            height: auto;
            filter: drop-shadow(0 5px 15px rgba(0,0,0,0.1));
            animation: floaty 3s ease-in-out infinite;
        }

        .cinnamoroll { animation-delay: 0.5s; }
        .hellokitty { animation-delay: 0s; }

        @keyframes floaty {
            0%, 100% { transform: translateY(0) rotate(-2deg); }
            50% { transform: translateY(-15px) rotate(2deg); }
        }

        h1 {
            color: #ff69b4;
            font-size: 2rem;
            margin: 10px 0;
        }

        p {
            color: #ff8dc7;
            font-size: 1.1rem;
        }

        /* Falling Decorations */
        .deco {
            position: absolute;
            top: -10%;
            pointer-events: none;
            animation: fall linear forwards;
        }

        @keyframes fall {
            to {
                transform: translateY(110vh) rotate(360deg);
            }
        }

        .heart-bg {
            position: absolute;
            font-size: 2rem;
            color: #ffb6c1;
            opacity: 0.3;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            50% { transform: scale(1.2); opacity: 0.5; }
        }
    </style>
</head>
<body>

    <div class="kawaii-container">
        <div class="characters">
            <img src="