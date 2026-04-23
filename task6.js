const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const postcss = require("gulp-postcss");
const autoprefixer = require("autoprefixer");
const imagemin = require("gulp-imagemin");

function styles() {
  return gulp
    .src("src/scss/style.scss")
    .pipe(sass().on("error", sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(gulp.dest("dist/css"));
}


function images() {
  return gulp
    .src("src/images/*.{png,jpg}")
    .pipe(imagemin())
    .pipe(gulp.dest("dist/images"));
}


exports.build = gulp.parallel(styles, images);