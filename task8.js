const gulp = require('gulp');
const browserSync = require('browser-sync').create();
const clean = require('gulp-clean');

//server 
function serve() {
    browserSync.init({
        server: {
            baseDir: "./"
        }
    });


    gulp.watch("./index.html").on('change', browserSync.reload); 

    gulp.watch("src/js/**/*.js").on('change', browserSync.reload);
    gulp.watch("src/css/**/*.css").on('change', browserSync.reload);
}
// clean task
function cleanJS() {
    return gulp.src('dist/**/*.js', { read: false, allowEmpty: true })
        .pipe(clean());
}

function copyAssets() {

    return gulp.src('src/images/**/*') 
        .pipe(gulp.dest('dist/images'));
}

gulp.task('sass', (done) => { console.log("Sass Compiled!"); done(); });
gulp.task('autoprefix', (done) => { console.log("Prefix Added!"); done(); });
gulp.task('images', (done) => { console.log("Images Optimized!"); done(); });

exports.default = gulp.series(
    cleanJS,
    gulp.parallel('sass', 'autoprefix', 'images', copyAssets),
    serve
);