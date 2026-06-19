import re
import os

def fix_file(filepath, fields):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    content = re.sub(r'@Data\n', '', content)
    content = re.sub(r'@AllArgsConstructor\n', '', content)
    
    # Remove existing closing brace
    content = content.rstrip().rstrip('}')
    
    getters_setters = "\n"
    for type_name, field_name in fields:
        capitalized = field_name[0].upper() + field_name[1:]
        getters_setters += f"    public {type_name} get{capitalized}() {{ return {field_name}; }}\n"
        getters_setters += f"    public void set{capitalized}({type_name} {field_name}) {{ this.{field_name} = {field_name}; }}\n"
    
    if "AuthResponse" in filepath:
        getters_setters = "\n    public AuthResponse(String token, String role) { this.token = token; this.role = role; }\n" + getters_setters
        
    content += getters_setters + "}\n"
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

fix_file('src/main/java/com/project/flightbooking/entity/Airport.java', [('String', 'code'), ('String', 'name')])
fix_file('src/main/java/com/project/flightbooking/dto/request/AuthRequest.java', [('String', 'username'), ('String', 'password')])
fix_file('src/main/java/com/project/flightbooking/dto/response/AuthResponse.java', [('String', 'token'), ('String', 'role')])
fix_file('src/main/java/com/project/flightbooking/dto/request/RegisterRequest.java', [('String', 'username'), ('String', 'email'), ('String', 'password')])
fix_file('src/main/java/com/project/flightbooking/dto/response/AircraftDto.java', [('Long', 'id'), ('String', 'model'), ('int', 'totalSeats')])
fix_file('src/main/java/com/project/flightbooking/dto/response/UserDto.java', [('Long', 'id'), ('String', 'username'), ('String', 'email'), ('String', 'role')])

print('Done fixing')
