/* Reset */
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, Helvetica, sans-serif;             hvyuj
}jk/0 .

/* Body */
body{
    background-color: #0f1c2e;
    color: white;
}

/* About Section */
.about{
    padding: 60px 10%;
}

.about-container{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 50px;
}

.about-image img{
    width: 300px;
    height: 350px;
    border-radius: 10px;
    object-fit: cover;
}

.facts{
    color: #9acd32;
    margin-bottom: 10px;
}

.about-content h2{
    font-size: 32px;
    margin-bottom: 20px;
}

.about-content p{
    line-height: 1.6;
    margin-bottom: 15px;
    color: #dcdcdc;
}

/* Skills Section */
.skills{
    padding: 40px 10%;
}

.skills h3{
    color: #9acd32;
    margin-bottom: 30px;
}

.skills-container{
    display: flex;
    gap: 30px;
    flex-wrap: wrap;
}

.skill-box{
    background-color: #1b2a41;
    width: 150px;
    height: 150px;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
}

.skill-box img{
    width: 60px;
    margin-bottom: 10px;
}

.skill-box p{
    font-weight: bold;
}

.skill-box:hover{
    transform: translateY(-10px);
    background-color: #243b5a;
}