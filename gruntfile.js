module.exports = function (grunt) {

    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        // -------------------- LESS --------------------
        less: {
            development: {
                files: {
                    'dev/styles/main.css': 'src/styles/main.less'
                }
            },
            production: {
                options: {
                    cleancss: true,
                    compress: true
                },
                files: {
                    'dist/styles/main.min.css': 'src/styles/main.less'
                }
            }
        },

        // -------------------- UGLIFY (JS) --------------------
        uglify: {
            dist: {
                files: {
                    'dist/scripts/main.min.js': ['src/scripts/main.js']
                }
            }
        },

        // -------------------- REPLACE --------------------
        replace: {
            dev: {
                options: {
                    patterns: [
                        {
                            match: 'endereco_do_css',
                            replacement: './styles/main.css'
                        },
                        {
                            match: 'endereco_do_js',
                            replacement: '../src/scripts/main.js'
                        }
                    ]
                },
                files: [
                    {
                        expand: true,
                        flatten: true,
                        src: ['src/index.html'],
                        dest: 'dev/'
                    }
                ]
            },

            dist: {
                options: {
                    patterns: [
                        {
                            match: 'endereco_do_css',
                            replacement: './styles/main.min.css'
                        },
                        {
                            match: 'endereco_do_js',
                            replacement: '../scripts/main.min.js'
                        }
                    ]
                },
                files: [
                    {
                        expand: true,
                        flatten: true,
                        src: ['prebuild/index.html'],
                        dest: 'dist/'
                    }
                ]
            }
        },

        // -------------------- HTMLMIN --------------------
        htmlmin: {
            dist: {
                options: {
                    removeComments: true,
                    collapseWhitespace: true
                },
                files: {
                    'prebuild/index.html': 'src/index.html'
                }
            }
        },

        // -------------------- WATCH --------------------
        watch: {
            less: {
                files: ['src/styles/**/*.less'],
                tasks: ['less:development']
            },
            html: {
                files: ['src/index.html'],
                tasks: ['replace:dev']
            }
        },

        // -------------------- CLEAN --------------------
        clean: {
            build: ['prebuild']
        }
    });

    // -------------------- LOAD TASKS --------------------
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-watch');
    grunt.loadNpmTasks('grunt-replace');
    grunt.loadNpmTasks('grunt-contrib-htmlmin');
    grunt.loadNpmTasks('grunt-contrib-clean');
    grunt.loadNpmTasks('grunt-contrib-uglify');

    // -------------------- REGISTER TASKS --------------------
    grunt.registerTask('default', ['less:development', 'replace:dev', 'watch']);

    grunt.registerTask('build', [
        'less:production',
        'uglify:dist',
        'htmlmin:dist',
        'replace:dist',
        'clean:build'
    ]);
};
