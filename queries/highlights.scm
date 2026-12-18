(comment) @comment

(path
  namespace: (identifier) @type)

(path
  name: (identifier) @type)

((path
  name: (identifier) @keyword)
  (#any-of? @keyword
    "import"
    "namespace"
    "def"
    "def_native"
    "fn"
    "const"
    "test"
    "val"
    "service"
    "interface"
    "method"
    "error"
    "throws"
    "match"
    "container"
    "union"
    "choice"
    "field"
    "virtual_field"
    "variant"
    "default"
    "export"
    "mangle"
    "argument"
    "type"))

((path
  name: (identifier) @boolean)
  (#any-of? @boolean "true" "false"))

(root) @keyword

(renamed
  "as" @keyword
  alias: (identifier) @type)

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

(record_rest) @operator

(pattern_bind
  "$" @punctuation.special
  name: (identifier) @variable)

(pattern_at
  "$" @punctuation.special
  name: (identifier) @variable
  "@" @operator)

(reference) @string.special.path

[
  (string)
  (string_block)
  (bytes)
] @string

[
  (bits)
  (nibbles)
  (hex_bytes)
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
