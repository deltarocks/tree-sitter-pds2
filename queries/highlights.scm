(path
  namespace: (identifier) @type)

(path
  name: (identifier) @type)

((path
  name: (identifier) @keyword)
  (#any-of? @keyword "def" "container" "field" "virtual_field"))

((path
  name: (identifier) @boolean)
  (#any-of? @boolean "true" "false"))

(root) @keyword

(attribute
  "@" @attribute
  name: (identifier) @attribute)

(block_attribute
  "@!" @attribute
  name: (identifier) @attribute)

(argument
  name: (identifier) @variable.parameter)

(record_field
  name: (identifier) @property)

(reference) @string.special.path

[
  (string)
  (string_block)
  (bytes)
] @string

[
  (number)
  (float)
] @number

(binary_expression
  operator: _ @operator)

"=>" @operator

[
  "("
  ")"
  "["
  "]"
  "{"
  "}"
] @punctuation.bracket

[
  ";"
  ","
  ":"
  "::"
] @punctuation.delimiter
