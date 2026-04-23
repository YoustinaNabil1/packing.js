const gulp = require("gulp");
const imagemin = require("gulp-imagemin");

function images() {
  return gulp
    .src("src/images/*.{png,jpg,jpeg}")
    .pipe(imagemin())
    .pipe(gulp.dest("dist/images"));
}

module.exports = images;