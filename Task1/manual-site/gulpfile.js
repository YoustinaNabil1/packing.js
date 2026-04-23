const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const concat = require('gulp-concat');
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();
const gulpClean = require('gulp-clean');

gulp.task('styles', function () {
  return gulp.src('src/scss/**/*.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(gulp.dest('dist/css'))
    .pipe(browserSync.stream());
});



gulp.task('scripts', function () {
  return gulp.src('src/js/*.js')
    .pipe(concat('all.js'))
    .pipe(gulp.dest('dist/js'))
    .pipe(browserSync.stream());
});



gulp.task('images', function () {
  return gulp.src('src/images/*')
    .pipe(imagemin())
    .pipe(gulp.dest('dist/images'));
});



gulp.task('copyAssets', function () {
  return gulp.src('src/assets/**/*')
    .pipe(gulp.dest('dist/assets'));
});



gulp.task('clean', function () {
  return gulp.src('dist/js/*.js', { allowEmpty: true, read: false })
    .pipe(gulpClean());
});



gulp.task('serve', function () {
  browserSync.init({
    server: {
      baseDir: "./src"
    }
  });



  gulp.watch('src/scss/**/*.scss', gulp.series('styles'));
  gulp.watch('src/js/*.js', gulp.series('scripts'));
  gulp.watch('src/images/*', gulp.series('images'));
  gulp.watch('src/assets/**/*', gulp.series('copyAssets'));

  gulp.watch('src/index.html').on('change', browserSync.reload);
  gulp.watch('src/css/*.css').on('change', browserSync.reload);
});

gulp.task('build', gulp.parallel(
  'styles',
  'scripts',
  'images',
  'copyAssets'
));

gulp.task('default', gulp.series(
  'clean',
  'build',
  'serve'
));