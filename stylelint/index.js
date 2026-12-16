export default {
  extends: [
    'stylelint-config-recommended-scss',
    'stylelint-prettier/recommended',
  ],
  rules: {
    'annotation-no-unknown': [true, { ignoreAnnotations: ['default'] }],
    'no-descending-specificity': null,
    'scss/at-extend-no-missing-placeholder': null,
    'scss/comment-no-empty': null,
    'scss/function-no-unknown': null,
    'scss/load-no-partial-leading-underscore': null,
    'scss/no-global-function-names': null,
    'scss/operator-no-unspaced': null,
    'selector-pseudo-class-no-unknown': [
      true,
      { ignorePseudoClasses: ['global'] },
    ],
  },
}
