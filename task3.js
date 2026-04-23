 
 const e = require("express");
const gulp = require("gulp");
 const concat =require("gulp-concat");

 function concatJs(){
    return gulp.src("src/js/*.js")
    .pipe(concat("all.js"))
    .pipe(gulp.dest("dist"))
 }

 exports.default = concatJs;

