var movies =["ramayana","jailer2"]
function LoadMovies(){
    document.getElementById("lstMovies").innerHTML="";
    movies.map(function(movie){
        var option = document.createElement("option");
        option.text=movie.toUpperCase();
        option.value=movie;
        document.getElementById("lstMovies").appendChild(option);
    })

    document.getElementById("lblCount").innerHTML=`Total number of Movies : ${movies.length}`;
}
function AddMovie(){
    var movieName = document.getElementById("txtMovie").value;
    movies.push(movieName);
    alert(`${movieName} Added to List`);
    LoadMovies();
    document.getElementById("txtMovie").value="";
}
function SortAsc(){
    movies.sort();
    LoadMovies();
}
function SortDesc(){
    movies.sort().reverse()
    LoadMovies()

}
function DeleteMovie(){
    var selectedMovieName=document.getElementById("lstMovies").value;
    var selectMovieIndex=movies.indexOf(selectedMovieName);
    var flag=confirm(`Are yor sure?\nWant to delete ${selectedMovieName}`);
    if (flag===true){
        movies.splice(selectMovieIndex,1);
        LoadMovies();
    }
}
function ClearAll(){
    movies.length=0;
    LoadMovies();
}
function EditClick(){
    document.getElementById("txtEditMovie").value=document.getElementById("lstMovies").value;
}
function SaveClick(){
    var selectedMovieName=document.getElementById("lstMovies").value;
    var selectMovieIndex=movies.indexOf(selectedMovieName);
    var editedMovieName=document.getElementById("txtEditMovie").value;
    movies[selectMovieIndex]=editedMovieName;
    LoadMovies();
}


