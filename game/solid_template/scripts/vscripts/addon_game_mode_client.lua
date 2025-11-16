local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__DecorateLegacy = ____lualib.__TS__DecorateLegacy
local __TS__New = ____lualib.__TS__New
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["9"] = 3,["10"] = 3,["11"] = 5,["12"] = 6,["13"] = 8,["14"] = 10,["15"] = 10,["16"] = 11,["17"] = 12,["18"] = 13,["19"] = 12,["20"] = 15,["21"] = 16,["23"] = 18,["24"] = 18,["25"] = 18,["26"] = 19,["27"] = 18,["28"] = 18,["29"] = 18,["30"] = 15,["31"] = 10,["32"] = 30,["33"] = 30,["35"] = 32,["36"] = 33,["38"] = 36});
local ____exports = {}
local ____tstl_2Dutils = require("lib.tstl-utils")
local reloadable = ____tstl_2Dutils.reloadable
SendToConsole("dota_combine_models 0")
Convars:SetBool("dota_combine_models", false)
require("requires")
local MClient = __TS__Class()
MClient.name = "MClient"
__TS__ClassExtends(MClient, CModule)
function MClient.prototype.initPriority(self)
    return 1
end
function MClient.prototype.init(self, bReload)
    if not bReload then
    end
    GameEvent(
        "cl_script_reload",
        function()
            require("addon_game_mode_client")
        end,
        nil
    )
end
MClient = __TS__DecorateLegacy({reloadable}, MClient)
if Client == nil then
    Client = __TS__New(MClient)
end
if not GameModeActivated then
    CModule:initialize()
end
require("reload")
return ____exports
