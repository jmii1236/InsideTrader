import json

class JsonEncoders(json.JSONEncoder):
    def default(self,obj):
        if(isinstance(obj,list)):
            return obj
        return json.JSONEncoder.default(self,obj)

        