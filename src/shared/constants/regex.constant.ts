const REGEX_CONSTANT = {
  REGEX: {
    RESET_PASS: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{16,}$/,
    USERNAME: /^(?=.{3,50}$)[a-z]([a-z]|-(?=[a-z]))*[a-z]$/,
    PHONE: /^[+-]?[0-9]+$/,
  },
}

export default REGEX_CONSTANT
