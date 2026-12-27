db = connect("mongodb://192.168.122.156:27017/Alura_series");

db.series.drop();


db.series.insertOne(                  //← collection
   { 
    "Série": "The Walking Dead",                    //← field: value ↘
    "Ano de lançamento": 2016,
    "Temporadas disponíveis": 9,
    "Linguagem": "Inglês",
    "Genero": ["Drama","Terror","Apocalipce Zumbi"],
    "IMDb Avaliação": 8.3,
    "Classificação": "18+"
    }
  )


db.series.insertMany(
[
    {   "Série": "Made in Heaven",
        "Temporadas disponíveis": 1,
        "Linguagem": "Hindi",
        "Genero": ["Drama"],
        "IMDb Avaliação": 8.3,
        "Classificação": "18+"
    },{
        "Série": "Homecoming",
        "Temporadas disponíveis": 2,
        "Linguagem": "Inglês",
        "Genero": ["Drama"],
        "IMDb Avaliação": 7.5,
        "Classificação": "16+"
    }
]
);

